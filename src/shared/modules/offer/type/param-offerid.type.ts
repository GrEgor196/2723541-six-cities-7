import type { ParamsDictionary } from 'express-serve-static-core';

export interface ParamOfferId extends ParamsDictionary {
  offerId: string;
}
