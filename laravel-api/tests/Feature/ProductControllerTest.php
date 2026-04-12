<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductControllerTest extends TestCase
{
    use RefreshDatabase;

    private function makeCategory(): Category
    {
        return Category::create(['name' => 'Electronics', 'slug' => 'electronics']);
    }

    private function makeProduct(Category $category, array $overrides = []): Product
    {
        return Product::create(array_merge([
            'category_id' => $category->id,
            'name'        => 'Test Product',
            'description' => 'A test product',
            'price'       => 100000,
            'stock'       => 10,
        ], $overrides));
    }

    private function adminToken(): string
    {
        $admin = User::factory()->create(['role' => 'admin']);
        return $admin->createToken('auth_token')->plainTextToken;
    }

    // ── Requirement 4.1 ──────────────────────────────────────────────────────
    public function test_index_returns_paginated_products(): void
    {
        $cat = $this->makeCategory();
        $this->makeProduct($cat, ['name' => 'Product A']);
        $this->makeProduct($cat, ['name' => 'Product B']);

        $response = $this->getJson('/api/products');

        $response->assertStatus(200)
                 ->assertJsonPath('success', true)
                 ->assertJsonStructure(['data' => ['data', 'total', 'per_page']]);
    }

    public function test_index_filters_by_category_id(): void
    {
        $cat1 = $this->makeCategory();
        $cat2 = Category::create(['name' => 'Fashion', 'slug' => 'fashion']);
        $this->makeProduct($cat1, ['name' => 'Laptop']);
        $this->makeProduct($cat2, ['name' => 'Shirt']);

        $response = $this->getJson("/api/products?category_id={$cat1->id}");

        $response->assertStatus(200)
                 ->assertJsonCount(1, 'data.data')
                 ->assertJsonPath('data.data.0.name', 'Laptop');
    }

    public function test_index_filters_by_name(): void
    {
        $cat = $this->makeCategory();
        $this->makeProduct($cat, ['name' => 'Gaming Laptop']);
        $this->makeProduct($cat, ['name' => 'Office Chair']);

        $response = $this->getJson('/api/products?name=laptop');

        $response->assertStatus(200)
                 ->assertJsonCount(1, 'data.data')
                 ->assertJsonPath('data.data.0.name', 'Gaming Laptop');
    }

    // ── Requirement 4.2 ──────────────────────────────────────────────────────
    public function test_show_returns_product_with_category(): void
    {
        $cat     = $this->makeCategory();
        $product = $this->makeProduct($cat);

        $response = $this->getJson("/api/products/{$product->id}");

        $response->assertStatus(200)
                 ->assertJsonPath('success', true)
                 ->assertJsonPath('data.id', $product->id)
                 ->assertJsonStructure(['data' => ['category']]);
    }

    // ── Requirement 4.3 ──────────────────────────────────────────────────────
    public function test_show_returns_404_for_nonexistent_product(): void
    {
        $response = $this->getJson('/api/products/00000000-0000-0000-0000-000000000000');

        $response->assertStatus(404)
                 ->assertJsonPath('message', 'Product not found');
    }

    // ── Requirement 4.4 ──────────────────────────────────────────────────────
    public function test_store_creates_product(): void
    {
        $cat   = $this->makeCategory();
        $token = $this->adminToken();

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/admin/products', [
                             'category_id' => $cat->id,
                             'name'        => 'New Product',
                             'price'       => 50000,
                             'stock'       => 5,
                         ]);

        $response->assertStatus(201)
                 ->assertJsonPath('success', true)
                 ->assertJsonPath('data.name', 'New Product');

        $this->assertDatabaseHas('products', ['name' => 'New Product']);
    }

    // ── Requirement 4.7 ──────────────────────────────────────────────────────
    public function test_store_returns_422_for_negative_price(): void
    {
        $cat   = $this->makeCategory();
        $token = $this->adminToken();

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/admin/products', [
                             'category_id' => $cat->id,
                             'name'        => 'Bad Product',
                             'price'       => -1,
                             'stock'       => 5,
                         ]);

        $response->assertStatus(422);
    }

    public function test_store_returns_422_for_negative_stock(): void
    {
        $cat   = $this->makeCategory();
        $token = $this->adminToken();

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/admin/products', [
                             'category_id' => $cat->id,
                             'name'        => 'Bad Product',
                             'price'       => 10000,
                             'stock'       => -1,
                         ]);

        $response->assertStatus(422);
    }

    // ── Requirement 4.5 ──────────────────────────────────────────────────────
    public function test_update_modifies_product(): void
    {
        $cat     = $this->makeCategory();
        $product = $this->makeProduct($cat);
        $token   = $this->adminToken();

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->putJson("/api/admin/products/{$product->id}", ['name' => 'Updated Name']);

        $response->assertStatus(200)
                 ->assertJsonPath('data.name', 'Updated Name');
    }

    // ── Requirement 4.6 ──────────────────────────────────────────────────────
    public function test_destroy_deletes_product(): void
    {
        $cat     = $this->makeCategory();
        $product = $this->makeProduct($cat);
        $token   = $this->adminToken();

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->deleteJson("/api/admin/products/{$product->id}");

        $response->assertStatus(204);
        $this->assertDatabaseMissing('products', ['id' => $product->id]);
    }
}
