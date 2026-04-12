<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CategoryControllerTest extends TestCase
{
    use RefreshDatabase;

    private function adminUser(): User
    {
        return User::factory()->create(['role' => 'admin']);
    }

    // ── Requirement 5.1 ──────────────────────────────────────────────────────
    public function test_index_returns_all_categories(): void
    {
        Category::create(['name' => 'Electronics', 'slug' => 'electronics']);
        Category::create(['name' => 'Fashion', 'slug' => 'fashion']);

        $response = $this->getJson('/api/categories');

        $response->assertStatus(200)
                 ->assertJsonPath('success', true)
                 ->assertJsonCount(2, 'data');
    }

    public function test_index_returns_empty_when_no_categories(): void
    {
        $response = $this->getJson('/api/categories');

        $response->assertStatus(200)
                 ->assertJsonPath('success', true)
                 ->assertJsonCount(0, 'data');
    }

    // ── Requirement 5.2 ──────────────────────────────────────────────────────
    public function test_store_creates_category_with_auto_slug(): void
    {
        $admin = $this->adminUser();
        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/admin/categories', ['name' => 'Home & Garden']);

        $response->assertStatus(201)
                 ->assertJsonPath('success', true)
                 ->assertJsonPath('data.name', 'Home & Garden')
                 ->assertJsonPath('data.slug', 'home-garden');

        $this->assertDatabaseHas('categories', ['name' => 'Home & Garden', 'slug' => 'home-garden']);
    }

    // ── Requirement 5.3 ──────────────────────────────────────────────────────
    public function test_store_returns_422_for_duplicate_name(): void
    {
        Category::create(['name' => 'Electronics', 'slug' => 'electronics']);

        $admin = $this->adminUser();
        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/admin/categories', ['name' => 'Electronics']);

        $response->assertStatus(422);
    }

    public function test_store_requires_admin_role(): void
    {
        $customer = User::factory()->create(['role' => 'customer']);
        $token = $customer->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/admin/categories', ['name' => 'New Category']);

        $response->assertStatus(403);
    }

    public function test_store_requires_authentication(): void
    {
        $response = $this->postJson('/api/admin/categories', ['name' => 'New Category']);

        $response->assertStatus(401);
    }
}
