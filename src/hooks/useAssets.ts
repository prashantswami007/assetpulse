import { useQuery } from '@tanstack/react-query';
import { assetService } from '@/services/assetService';

export function useFleet() {
  return useQuery({ queryKey: ['fleet'], queryFn: assetService.getFleet });
}

export function useAsset(id: string | undefined) {
  return useQuery({
    queryKey: ['asset', id],
    queryFn: () => assetService.getAssetById(id!),
    enabled: !!id,
  });
}

export function useFleetSummary() {
  return useQuery({ queryKey: ['fleet-summary'], queryFn: assetService.getFleetSummary });
}

export function useAlerts() {
  return useQuery({ queryKey: ['alerts'], queryFn: assetService.getAlerts });
}

export function usePlantContext() {
  return useQuery({ queryKey: ['plant-context'], queryFn: assetService.getPlantContext });
}

export function useFleetHealthTrend() {
  return useQuery({ queryKey: ['fleet-health-trend'], queryFn: assetService.getFleetHealthTrend });
}

export function useAnalytics() {
  return useQuery({ queryKey: ['analytics'], queryFn: assetService.getAnalytics });
}

export function useReportCatalog() {
  return useQuery({ queryKey: ['report-catalog'], queryFn: assetService.getReportCatalog });
}
