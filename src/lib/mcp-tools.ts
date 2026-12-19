import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  BRAND_CHARTS,
  calculateBikeFit,
  type BrandId,
  type DisciplineId,
  type PostureId,
} from '../data/bike-geometry';

export const SITE_MCP_QUERIES: string[] = [
  'Calculate road, gravel, MTB, or hybrid bike frame size from height and inseam in cm or inches',
  'Look up official Trek, Specialized, Giant, Canyon, and Cannondale bike size charts',
  'Compute LeMond 0.883x saddle height, target stack, and target reach',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_bike_frame_size',
    description:
      'Calculate recommended bicycle frame size (cm, inches, S/M/L), LeMond 0.883x saddle height, target stack & reach, standover clearance, crank length, and brand-specific size match.',
    inputSchema: {
      type: 'object',
      properties: {
        discipline: {
          type: 'string',
          enum: ['road', 'gravel', 'mtb', 'hybrid', 'tt'],
          description: 'Bike discipline (default: road)',
        },
        heightCm: {
          type: 'number',
          description: 'Rider height in centimeters (145 to 208)',
        },
        inseamCm: {
          type: 'number',
          description: 'Barefoot cycling inseam in centimeters (65 to 102)',
        },
        posture: {
          type: 'string',
          enum: ['aggressive', 'balanced', 'upright'],
          description: 'Riding posture preference (default: balanced)',
        },
        brand: {
          type: 'string',
          enum: ['trek', 'specialized', 'giant', 'canyon', 'cannondale'],
          description: 'Manufacturer chart to match (default: trek)',
        },
      },
      required: ['heightCm', 'inseamCm'],
    },
    handler: (args: Record<string, unknown>) => {
      const discipline = String(args.discipline || 'road').toLowerCase() as DisciplineId;
      const posture = String(args.posture || 'balanced').toLowerCase() as PostureId;
      const brand = String(args.brand || 'trek').toLowerCase() as BrandId;
      const heightCm = Number(args.heightCm) || 178;
      const inseamCm = Number(args.inseamCm) || 82;
      const fit = calculateBikeFit({ discipline, heightCm, inseamCm, posture, brand });
      return {
        ...fit,
        calculatorUrl: `${SITE.url}/calculator/?type=${fit.discipline}&height=${fit.heightCm}&inseam=${fit.inseamCm}&posture=${fit.posture}&brand=${fit.brand}`,
      };
    },
  },
  {
    name: 'get_brand_size_chart',
    description:
      'Return the complete manufacturer sizing table (height cm, inseam cm, road size, MTB size, typical stack & reach mm) for Trek, Specialized, Giant, Canyon, or Cannondale.',
    inputSchema: {
      type: 'object',
      properties: {
        brand: {
          type: 'string',
          enum: ['trek', 'specialized', 'giant', 'canyon', 'cannondale'],
          description: 'Bike brand identifier',
        },
      },
      required: ['brand'],
    },
    handler: (args: Record<string, unknown>) => {
      const id = String(args.brand || 'trek').toLowerCase() as BrandId;
      const chart = BRAND_CHARTS[id] || BRAND_CHARTS.trek;
      return {
        brand: chart.name,
        fitBias: chart.fitBias,
        officialUrl: chart.officialUrl,
        chartUrl: `${SITE.url}/brands/${chart.slug}/`,
        rows: chart.rows,
      };
    },
  },
];
