import { z } from 'zod';
import { plasticTypes, products, collectionCentres, modules } from './schema';

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  plastics: {
    list: {
      method: 'GET' as const,
      path: '/api/plastics',
      responses: {
        200: z.array(z.custom<typeof plasticTypes.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/plastics/:id',
      responses: {
        200: z.custom<typeof plasticTypes.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  products: {
    list: {
      method: 'GET' as const,
      path: '/api/products',
      input: z.object({
        search: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof products.$inferSelect & { plasticType: typeof plasticTypes.$inferSelect | null }>()),
      },
    },
  },
  centres: {
    list: {
      method: 'GET' as const,
      path: '/api/centres',
      input: z.object({
        city: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof collectionCentres.$inferSelect>()),
      },
    },
  },
  modules: {
    list: {
      method: 'GET' as const,
      path: '/api/modules',
      responses: {
        200: z.array(z.custom<typeof modules.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
