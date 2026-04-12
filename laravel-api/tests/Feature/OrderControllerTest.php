<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrderControllerTest extends TestCase
{
    use RefreshDatabase;

    private function makeCustomer(): User
    {
        return User::factory()->create(['role' => 'customer']);
    }

    private function makeAdmin(): User
    {
        return User::factory()->create(['role' => 'admin']);
    }

    private function makeProduct(int $stock = 10, float $price = 50000): Product
    {
        $cat = Category::create(['name' => 'Cat ' . uniqid(), 'slug' => 'cat-' . uniqid()]);
        return Product::create([
            'category_id' => $cat->id,
            'name'        => 'Product ' . uniqid(),
            'price'       => $price,
            'stock'       => $stock,
        ]);
    }

    // ── Requirement 6.1 ──────────────────────────────────────────────────────
    public function test_store_creates_order_and_decrements_stock(): void
    {
        $customer = $this->makeCustomer();
        $product  = $this->makeProduct(10, 50000);
        $token    = $customer->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/orders', [
                             'items' => [['product_id' => $product->id, 'quantity' => 2]],
                         ]);

        $response->assertStatus(201)
                 ->assertJsonPath('success', true)
                 ->assertJsonPath('data.total_amount', '100000.00');

        $this->assertDatabaseHas('orders', ['user_id' => $customer->id, 'status' => 'pending']);
        $this->assertEquals(8, $product->fresh()->stock);
    }

    // ── Requirement 6.2 ──────────────────────────────────────────────────────
    public function test_store_returns_422_when_product_not_found(): void
    {
        $customer = $this->makeCustomer();
        $token    = $customer->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/orders', [
                             'items' => [['product_id' => '00000000-0000-0000-0000-000000000000', 'quantity' => 1]],
                         ]);

        $response->assertStatus(422);
    }

    // ── Requirement 6.3 ──────────────────────────────────────────────────────
    public function test_store_returns_422_when_insufficient_stock(): void
    {
        $customer = $this->makeCustomer();
        $product  = $this->makeProduct(2);
        $token    = $customer->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/orders', [
                             'items' => [['product_id' => $product->id, 'quantity' => 5]],
                         ]);

        $response->assertStatus(422);
    }

    // ── Requirement 6.4 ──────────────────────────────────────────────────────
    public function test_index_returns_only_user_orders(): void
    {
        $customer1 = $this->makeCustomer();
        $customer2 = $this->makeCustomer();
        $product   = $this->makeProduct();

        Order::create(['user_id' => $customer1->id, 'status' => 'pending', 'total_amount' => 50000]);
        Order::create(['user_id' => $customer2->id, 'status' => 'pending', 'total_amount' => 50000]);

        $token = $customer1->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->getJson('/api/orders');

        $response->assertStatus(200)
                 ->assertJsonCount(1, 'data');
    }

    // ── Requirement 6.5 ──────────────────────────────────────────────────────
    public function test_show_returns_order_for_owner(): void
    {
        $customer = $this->makeCustomer();
        $order    = Order::create(['user_id' => $customer->id, 'status' => 'pending', 'total_amount' => 50000]);
        $token    = $customer->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->getJson("/api/orders/{$order->id}");

        $response->assertStatus(200)
                 ->assertJsonPath('data.id', $order->id);
    }

    // ── Requirement 6.6 ──────────────────────────────────────────────────────
    public function test_show_returns_403_for_other_user_order(): void
    {
        $customer1 = $this->makeCustomer();
        $customer2 = $this->makeCustomer();
        $order     = Order::create(['user_id' => $customer1->id, 'status' => 'pending', 'total_amount' => 50000]);
        $token     = $customer2->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->getJson("/api/orders/{$order->id}");

        $response->assertStatus(403);
    }

    // ── Requirement 6.7 ──────────────────────────────────────────────────────
    public function test_admin_index_returns_all_orders(): void
    {
        $customer1 = $this->makeCustomer();
        $customer2 = $this->makeCustomer();
        Order::create(['user_id' => $customer1->id, 'status' => 'pending', 'total_amount' => 50000]);
        Order::create(['user_id' => $customer2->id, 'status' => 'pending', 'total_amount' => 75000]);

        $admin = $this->makeAdmin();
        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->getJson('/api/admin/orders');

        $response->assertStatus(200)
                 ->assertJsonPath('success', true)
                 ->assertJsonStructure(['data' => ['data', 'total']]);

        $this->assertEquals(2, $response->json('data.total'));
    }

    // ── Requirement 6.8 ──────────────────────────────────────────────────────
    public function test_update_status_changes_order_status(): void
    {
        $customer = $this->makeCustomer();
        $order    = Order::create(['user_id' => $customer->id, 'status' => 'pending', 'total_amount' => 50000]);
        $admin    = $this->makeAdmin();
        $token    = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->putJson("/api/admin/orders/{$order->id}/status", ['status' => 'processing']);

        $response->assertStatus(200)
                 ->assertJsonPath('data.status', 'processing');

        $this->assertDatabaseHas('orders', ['id' => $order->id, 'status' => 'processing']);
    }

    public function test_update_status_rejects_invalid_status(): void
    {
        $customer = $this->makeCustomer();
        $order    = Order::create(['user_id' => $customer->id, 'status' => 'pending', 'total_amount' => 50000]);
        $admin    = $this->makeAdmin();
        $token    = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->putJson("/api/admin/orders/{$order->id}/status", ['status' => 'invalid_status']);

        $response->assertStatus(422);
    }
}
