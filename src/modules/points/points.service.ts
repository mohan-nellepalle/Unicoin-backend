import { prisma } from "../../config/prisma";

export const earnPoints = async (input: {
  customerId: string;
  storeId: string;
  points: number;
  amount?: number;
  sourceType: "SALE" | "MANUAL" | "SYSTEM";
  sourceId?: string;
}) => {
  await prisma.pointsLedger.create({
    data: {
      customerId: input.customerId,
      storeId: input.storeId,
      type: "EARN",
      points: input.points,
      amount: input.amount,
      sourceType: input.sourceType,
      sourceId: input.sourceId
    }
  });

  const membership = await prisma.membership.findFirst({
    where: { customerId: input.customerId, storeId: input.storeId }
  });

  if (membership) {
    await prisma.membership.update({
      where: { id: membership.id },
      data: {
        pointsBalance: membership.pointsBalance + input.points,
        totalEarned: membership.totalEarned + input.points,
        totalVisits: membership.totalVisits + 1,
        lastVisitAt: new Date()
      }
    });
  } else {
    await prisma.membership.create({
      data: {
        customerId: input.customerId,
        storeId: input.storeId,
        pointsBalance: input.points,
        totalEarned: input.points,
        totalVisits: 1,
        lastVisitAt: new Date()
      }
    });
  }
};

export const getCustomerPointsSummary = async (customerId: string) => {
  const memberships = await prisma.membership.findMany({ where: { customerId } });
  const totals = memberships.reduce(
    (acc: { balance: number; earned: number; redeemed: number }, m: any) => {
      acc.balance += m.pointsBalance;
      acc.earned += m.totalEarned;
      acc.redeemed += m.totalRedeemed;
      return acc;
    },
    { balance: 0, earned: 0, redeemed: 0 }
  );
  return { totals, stores: memberships };
};
