import type { AddressType } from "../../../types";

export type ContractClass<T> = new (address: AddressType) => T;
