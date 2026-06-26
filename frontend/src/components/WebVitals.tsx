'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    // If telemetry threshold is exceeded or non-production, log Web Vitals
    if (process.env.NODE_ENV !== 'production' || metric.value > 1000) {
      console.log(`[Web Vitals] ${metric.name}: ${Math.round(metric.value)}`);
    }
  })
  return null;
}
