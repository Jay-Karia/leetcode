class Cashier {
	private readonly discountEvery: number;
	private readonly discountPercent: number;
	private readonly priceByProductId: Map<number, number>;
	private customerCount: number;

	constructor(n: number, discount: number, products: number[], prices: number[]) {
		this.discountEvery = n;
		this.discountPercent = discount;
		this.priceByProductId = new Map<number, number>();
		this.customerCount = 0;

		for (let i = 0; i < products.length; i++) {
			this.priceByProductId.set(products[i], prices[i]);
		}
	}

	getBill(product: number[], amount: number[]): number {
		this.customerCount += 1;

		let subtotal = 0;
		for (let i = 0; i < product.length; i++) {
			const productId = product[i];
			const quantity = amount[i];
			const unitPrice = this.priceByProductId.get(productId) ?? 0;

			subtotal += unitPrice * quantity;
		}

		const shouldApplyDiscount = this.customerCount % this.discountEvery === 0;
		if (!shouldApplyDiscount) {
			return subtotal;
		}

		const discountFactor = (100 - this.discountPercent) / 100;
		return subtotal * discountFactor;
	}
}

/**
 * Your Cashier object will be instantiated and called as such:
 * const obj = new Cashier(n, discount, products, prices)
 * const param_1 = obj.getBill(product, amount)
 */
