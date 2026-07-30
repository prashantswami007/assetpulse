import { mockAssets, getAssetById } from '@/data/mockAssets';
import { fleetSummary } from '@/data/fleetSummary';
import { mockAlerts } from '@/data/mockAlerts';
import { plantContext } from '@/data/plantContext';
import { fleetHealthTrend } from '@/data/fleetTrend';
import { fleetTrends, categoryStats, healthDistribution, fleetDegradationContributors } from '@/data/analyticsData';
import { reportCatalog } from '@/data/reports';
import type { Asset } from '@/types/equipment';

const LATENCY = 260;

function delay<T>(value: T, ms = LATENCY): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const assetService = {
  async getFleet(): Promise<Asset[]> {
    return delay(mockAssets);
  },

  async getAssetById(id: string): Promise<Asset | undefined> {
    return delay(getAssetById(id));
  },

  async getFleetSummary() {
    return delay(fleetSummary);
  },

  async getAlerts() {
    return delay(mockAlerts);
  },

  async getPlantContext() {
    return delay(plantContext, 80);
  },

  async getFleetHealthTrend() {
    return delay(fleetHealthTrend);
  },

  async getAnalytics() {
    return delay({ fleetTrends, categoryStats, healthDistribution, fleetDegradationContributors });
  },

  async getReportCatalog() {
    return delay(reportCatalog);
  },
};
