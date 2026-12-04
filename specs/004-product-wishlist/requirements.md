---
schema_version: 1
id: 004-product-wishlist
artifact: requirements
status: approved
author:
created: 2026-12-04
last_updated: 2026-12-04
---

# Product Wishlist — Requirements

## 1. Goal & Context

Add a wishlist as an MVP example of a new feature slice integrated with products, cart, authentication, routing, and the local API. Authenticated users can save and remove products, revisit their saved products on a dedicated page, and continue shopping from that page. Wishlist data remains available after a page refresh.

## 2. Requirements

- **R1**: WHEN an authenticated user saves a product, THE SYSTEM SHALL add it to that user's wishlist and make the saved state available on product cards, product details, and the wishlist.
- **R2**: WHEN an authenticated user removes a saved product from a product card, product details, or the wishlist, THE SYSTEM SHALL remove it from that user's wishlist.
- **R3**: WHEN an authenticated user opens `/wishlist`, THE SYSTEM SHALL show only that user's saved products; WHEN the wishlist is empty, THE SYSTEM SHALL show an empty state with a path to browse products.
- **R4**: WHEN a user selects a saved product on `/wishlist`, THE SYSTEM SHALL navigate to that product's details; WHEN the user chooses to add a saved product to the cart, THE SYSTEM SHALL use the existing cart behavior.
- **R5**: WHEN an authenticated user reloads `/wishlist`, THE SYSTEM SHALL retrieve the saved products from the local API and retain the wishlist contents.
- **R6**: WHEN an unauthenticated user opens `/wishlist` or tries to save or remove a product, THE SYSTEM SHALL redirect the user to sign-in.
- **R7**: WHEN a wishlist read or write request fails, THE SYSTEM SHALL present the failure using existing application error-handling patterns and SHALL NOT present an unsuccessful write as successful.

## 3. Non-Goals / Out of Scope

- Guest wishlists.
- Sharing or publishing a wishlist.
- Creating or managing multiple wishlists.
- Advanced wishlist filtering or sorting.
