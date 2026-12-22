import { Request, Response } from "express";
import { prisma } from "../config/database";
import { asyncHandler, CustomError } from "../middleware/errorHandler";
import { encryptAES, decryptAES } from "../utils/encryption";

const haversineMeters = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// Start a new trip
export const startTrip = asyncHandler(async (req: any, res: Response): Promise<void> => {
  const user = req.user;
  if (!user) throw new CustomError("Unauthorized", 401);

  const { timestamp, lat, lng, deviceid: deviceidRaw, deviceId, modes, companions, destLat, destLng, destAddress } = req.body as {
    timestamp?: string | number;
    lat?: number;
    lng?: number;
    deviceid?: string;
    deviceId?: string;
    modes?: string[];
    companions?: any;
    destLat?: number;
    destLng?: number;
    destAddress?: string;
  };

  const deviceid = deviceidRaw ?? deviceId;
  const startedAt = timestamp ? new Date(timestamp) : new Date();

  // End any active trip for this user from before (safety guard)
  await prisma.trip.updateMany({
    where: { userid: user.id, endedAt: null },
    data: { endedAt: new Date() },
  });

  const trip = await prisma.trip.create({
    data: {
      userid: user.id,
      deviceid: deviceid || null,
      startedAt,
      startLat: typeof lat === "number" ? lat : null,
      startLng: typeof lng === "number" ? lng : null,
      modes: Array.isArray(modes) ? modes : [],
      companions: companions ?? null,
      destLat: typeof destLat === "number" ? destLat : null,
      destLng: typeof destLng === "number" ? destLng : null,
      destAddressEncrypted: destAddress ? encryptAES(destAddress) : null,
    },
    select: {
      id: true,
      userid: true,
      deviceid: true,
      startedAt: true,
      startLat: true,
      startLng: true,
      modes: true,
      companions: true,
      destLat: true,
      destLng: true,
      destAddressEncrypted: true,
    },
  });

  // Decrypt before sending back
  const tripWithDecryptedAddress = {
    ...trip,
    destAddress: trip.destAddressEncrypted ? decryptAES(trip.destAddressEncrypted) : null,
  };

  res.status(201).json({ success: true, message: "Trip started", data: { trip: tripWithDecryptedAddress } });
});

// Ingest location points into an active trip
export const ingestLocation = asyncHandler(async (req: any, res: Response): Promise<void> => {
  const user = req.user;
  if (!user) throw new CustomError("Unauthorized", 401);

  const { tripId, timestamp, lat, lng, speed, accuracy, heading, clientId, mode } = req.body as {
    tripId: string;
    timestamp?: string | number;
    lat: number;
    lng: number;
    speed?: number;
    accuracy?: number;
    heading?: number;
    clientId?: string;
    mode?: string;
  };

  const trip = await prisma.trip.findFirst({ where: { id: tripId, userid: user.id } });
  if (!trip) throw new CustomError("Trip not found", 404);
  if (trip.endedAt) throw new CustomError("Trip already ended", 400);

  const when = timestamp ? new Date(timestamp) : new Date();

  await prisma.tripPoint.create({
    data: {
      tripId: trip.id,
      timestamp: when,
      lat,
      lng,
      speed: typeof speed === "number" ? speed : null,
      accuracy: typeof accuracy === "number" ? accuracy : null,
      heading: typeof heading === "number" ? heading : null,
      mode: mode || null,
      clientId: clientId || null,
    },
  });

  res.status(201).json({ success: true, message: "Location ingested" });
});

// Stop an active trip
export const stopTrip = asyncHandler(async (req: any, res: Response): Promise<void> => {
  const user = req.user;
  if (!user) throw new CustomError("Unauthorized", 401);

  const { tripId, timestamp, lat, lng } = req.body as {
    tripId: string;
    timestamp?: string | number;
    lat?: number;
    lng?: number;
  };

  const trip = await prisma.trip.findFirst({ where: { id: tripId, userid: user.id } });
  if (!trip) throw new CustomError("Trip not found", 404);
  if (trip.endedAt) throw new CustomError("Trip already ended", 400);

  const endedAt = timestamp ? new Date(timestamp) : new Date();

  // Compute totals so analytics/leaderboard (which sum distance_meters) have data
  const pts = await prisma.tripPoint.findMany({
    where: { tripId: trip.id },
    orderBy: { timestamp: 'asc' },
    select: { lat: true, lng: true },
  });
  let distanceMeters = 0;
  for (let i = 1; i < pts.length; i++) {
    distanceMeters += haversineMeters(pts[i - 1].lat, pts[i - 1].lng, pts[i].lat, pts[i].lng);
  }
  const durationSeconds = Math.max(0, Math.floor((endedAt.getTime() - trip.startedAt.getTime()) / 1000));

  const updated = await prisma.trip.update({
    where: { id: trip.id },
    data: {
      distanceMeters: Math.round(distanceMeters),
      durationSeconds,
      endedAt,
      endLat: typeof lat === "number" ? lat : null,
      endLng: typeof lng === "number" ? lng : null,
    },
    select: {
      id: true,
      userid: true,
      startedAt: true,
      endedAt: true,
      startLat: true,
      startLng: true,
      endLat: true,
      endLng: true,
      modes: true,
      destAddressEncrypted: true,
    },
  });

  const tripWithDecryptedAddress = {
    ...updated,
    destAddress: updated.destAddressEncrypted ? decryptAES(updated.destAddressEncrypted) : null,
  };

  res.status(200).json({ success: true, message: "Trip stopped", data: { trip: tripWithDecryptedAddress } });
});
