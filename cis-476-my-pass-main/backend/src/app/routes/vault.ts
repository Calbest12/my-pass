import { FastifyInstance } from 'fastify';

// Mock vault data - this will eventually come from a database
const mockVaultItems = [
  {
    id: '1',
    type: 'login',
    name: 'GitHub',
    username: 'user@example.com',
    password: '••••••••',
    url: 'https://github.com',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    type: 'login',
    name: 'Gmail',
    username: 'myemail@gmail.com',
    password: '••••••••',
    url: 'https://gmail.com',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: '3',
    type: 'credit_card',
    name: 'Visa Card',
    cardNumber: '•••• •••• •••• 1234',
    cardholderName: 'John Doe',
    expirationDate: '12/2026',
    cvv: '•••',
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-03-05'),
  },
  {
    id: '4',
    type: 'secure_note',
    name: 'WiFi Password',
    note: 'Home WiFi: MyNetwork, Password: ••••••••',
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date('2024-04-01'),
  },
];

export default async function (fastify: FastifyInstance) {
  // GET all vault items
  fastify.get('/vault', async function () {
    return {
      success: true,
      data: mockVaultItems,
    };
  });

  // GET single vault item by ID
  fastify.get<{ Params: { id: string } }>(
    '/vault/:id',
    async function (request, reply) {
      const { id } = request.params;
      const item = mockVaultItems.find((item) => item.id === id);

      if (!item) {
        reply.status(404);
        return {
          success: false,
          error: 'Vault item not found',
        };
      }

      return {
        success: true,
        data: item,
      };
    }
  );

  // GET vault items by type
  fastify.get<{ Querystring: { type?: string } }>(
    '/vault/filter',
    async function (request) {
      const { type } = request.query;

      if (!type) {
        return {
          success: true,
          data: mockVaultItems,
        };
      }

      const filtered = mockVaultItems.filter((item) => item.type === type);

      return {
        success: true,
        data: filtered,
      };
    }
  );

  // POST create new vault item (mock - not actually saving)
  fastify.post<{ Body: Record<string, unknown> }>(
    '/vault',
    async function (request, reply) {
      reply.status(201);
      return {
        success: true,
        message: 'Vault item created successfully',
        data: {
          id: String(mockVaultItems.length + 1),
          ...request.body,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      };
    }
  );
}
