import { HttpMethod } from './http-method.enum.js';
import type { NextFunction, Request, Response } from 'express';
import type { ParamsDictionary, Query } from 'express-serve-static-core';
import { Middleware } from '../middleware/middleware.interface.js';

export interface Route<
  Params extends ParamsDictionary = ParamsDictionary,
  ResponseBody = unknown,
  RequestBody = unknown,
  RequestQuery extends Query = Query,
> {
  path: string;
  method: HttpMethod;
  handler: (
    req: Request<Params, ResponseBody, RequestBody, RequestQuery>,
    res: Response<ResponseBody>,
    next: NextFunction,
  ) => void;
  middlewares?: Middleware[];
}
