var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var vault_exports = {};
__export(vault_exports, {
  default: () => vault_default
});
module.exports = __toCommonJS(vault_exports);
const mockVaultItems = [
  {
    id: "1",
    type: "login",
    name: "GitHub",
    username: "user@example.com",
    password: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    url: "https://github.com",
    createdAt: /* @__PURE__ */ new Date("2024-01-15"),
    updatedAt: /* @__PURE__ */ new Date("2024-01-15")
  },
  {
    id: "2",
    type: "login",
    name: "Gmail",
    username: "myemail@gmail.com",
    password: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    url: "https://gmail.com",
    createdAt: /* @__PURE__ */ new Date("2024-02-10"),
    updatedAt: /* @__PURE__ */ new Date("2024-02-10")
  },
  {
    id: "3",
    type: "credit_card",
    name: "Visa Card",
    cardNumber: "\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 1234",
    cardholderName: "John Doe",
    expirationDate: "12/2026",
    cvv: "\u2022\u2022\u2022",
    createdAt: /* @__PURE__ */ new Date("2024-03-05"),
    updatedAt: /* @__PURE__ */ new Date("2024-03-05")
  },
  {
    id: "4",
    type: "secure_note",
    name: "WiFi Password",
    note: "Home WiFi: MyNetwork, Password: \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    createdAt: /* @__PURE__ */ new Date("2024-04-01"),
    updatedAt: /* @__PURE__ */ new Date("2024-04-01")
  }
];
async function vault_default(fastify) {
  fastify.get("/vault", async function() {
    return {
      success: true,
      data: mockVaultItems
    };
  });
  fastify.get(
    "/vault/:id",
    async function(request, reply) {
      const { id } = request.params;
      const item = mockVaultItems.find((item2) => item2.id === id);
      if (!item) {
        reply.status(404);
        return {
          success: false,
          error: "Vault item not found"
        };
      }
      return {
        success: true,
        data: item
      };
    }
  );
  fastify.get(
    "/vault/filter",
    async function(request) {
      const { type } = request.query;
      if (!type) {
        return {
          success: true,
          data: mockVaultItems
        };
      }
      const filtered = mockVaultItems.filter((item) => item.type === type);
      return {
        success: true,
        data: filtered
      };
    }
  );
  fastify.post(
    "/vault",
    async function(request, reply) {
      reply.status(201);
      return {
        success: true,
        message: "Vault item created successfully",
        data: {
          id: String(mockVaultItems.length + 1),
          ...request.body,
          createdAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        }
      };
    }
  );
}
//# sourceMappingURL=vault.js.map
