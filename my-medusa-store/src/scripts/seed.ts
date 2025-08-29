import { ExecArgs } from "@medusajs/framework/types";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";

export default async function seedScript({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);

  try {
    logger.info("Starting seed script...");

    // Create default regions using the Region module
    const regionModuleService = container.resolve(Modules.REGION);

    // Check if regions already exist
    const [regions] = await regionModuleService.listAndCountRegions();

    if (regions.length === 0) {
      logger.info("Creating default regions...");

      // Create a default region
      const region = await regionModuleService.createRegions({
        name: "Default Region",
        currency_code: "usd",
      });

      logger.info(`Default region created successfully: ${region.id}`);
    } else {
      logger.info("Regions already exist, skipping region creation");
    }

    // Create default sales channels using the Sales Channel module
    const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);

    const [salesChannels] =
      await salesChannelModuleService.listAndCountSalesChannels();

    if (salesChannels.length === 0) {
      logger.info("Creating default sales channel...");

      const salesChannel = await salesChannelModuleService.createSalesChannels({
        name: "Default Sales Channel",
        description: "Created by seed script",
      });

      logger.info(
        `Default sales channel created successfully: ${salesChannel.id}`
      );
    } else {
      logger.info(
        "Sales channels already exist, skipping sales channel creation"
      );
    }

    // Create default store using the Store module
    const storeModuleService = container.resolve(Modules.STORE);

    const [stores] = await storeModuleService.listAndCountStores();

    if (stores.length === 0) {
      logger.info("Creating default store...");

      const store = await storeModuleService.createStores({
        name: "My Medusa Store",
        supported_currencies: [
          {
            currency_code: "usd",
            is_default: true,
          },
        ],
      });

      logger.info(`Default store created successfully: ${store.id}`);
    } else {
      logger.info("Store already exists, skipping store creation");
    }

    // Create a sample product using the Product module
    const productModuleService = container.resolve(Modules.PRODUCT);

    const [products] = await productModuleService.listAndCountProducts();

    if (products.length === 0) {
      logger.info("Creating sample product...");

      const product = await productModuleService.createProducts({
        title: "Sample Product",
        description: "This is a sample product created by the seed script",
        status: "published",
      });

      logger.info(`Sample product created successfully: ${product.id}`);
    } else {
      logger.info("Products already exist, skipping product creation");
    }

    logger.info("Seed script completed successfully!");
  } catch (error) {
    logger.error("Error running seed script:", error);
    throw error;
  }
}
