import { PriceCardBtnData } from './priceCardBtnType.ts';
export default class PriceCardData {
  constructor(
    public readonly title: string,
    public readonly description: string,
    public readonly listContent: string[],
    public readonly price: string,
    public readonly baseColor: string,
    public readonly gradient: string,
    public readonly btns: PriceCardBtnData[]
  ) {}
}
