import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/** The user ID always comes from the session — never from the body or query. */
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user;
});
