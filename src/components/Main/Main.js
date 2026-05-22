

import React from 'react';
import './Main.css';
import SearchBar from '../SearchBar/SearchBar';
import Cart from '../Cart/Cart';
import Filters from '../Filters/Filters';


const Main = () => (
	<div className="main-container">
		{/* Header Row */}
		<div className="main-header">
			<div className="logo">LOGO</div>
			<div className="header-search"><SearchBar /></div>
			<div><Cart /></div>
		</div>

		{/* Filters Row */}
		<div className="main-filters">
			<Filters />
			<div>Price ▼</div>
			<div>Rating ▼</div>
			<div>Sort By ▼</div>
		</div>

		{/* Product Listing Title */}
		<div className="product-listing-title">
			Product Listing
		</div>

		{/* Product Cards Grid */}
		<div className="product-cards">
			{[1,2,3].map((i) => (
				<div key={i} className="product-card">
					<div className="product-image">Image</div>
					<div className="product-name">Product Name</div>
					<div className="product-price">₹{[999, 1499, 799][i-1]}</div>
					<div>⭐ {[4.5, 4.2, 4.8][i-1]}</div>
					<button className="add-to-cart-btn">Add to Cart</button>
				</div>
			))}
		</div>

		{/* Shopping Cart Section */}
		<div className="shopping-cart-section">
			<div className="cart-title">Shopping Cart</div>
			<div className="cart-item-row">
				<span>Item Name × 1</span>
				<span>₹999</span>
				<button className="cart-remove-btn">❌</button>
			</div>
			<div className="cart-total">Total: ₹999</div>
		</div>
	</div>
);

export default Main;
