export default () => {
  return async (ctx: any, next: any) => {
    await next();

    const user = ctx.state.user;

    if (user) {
      const userWithOrg = await strapi.entityService.findOne(
        'plugin::users-permissions.user',
        user.id,
        { populate: ['organization'] }
      ) as any;

      console.log("Organization ID:", userWithOrg?.organization?.id)

      if (userWithOrg?.organization) {
        ctx.state.organizationId = userWithOrg.organization.id;
      }
    }
  };
};