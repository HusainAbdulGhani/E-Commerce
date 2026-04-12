<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    use RefreshDatabase;

    // ── Requirement 2.1 ──────────────────────────────────────────────────────
    public function test_register_success(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name'                  => 'Budi Santoso',
            'email'                 => 'budi@example.com',
            'password'              => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(201)
                 ->assertJsonPath('success', true)
                 ->assertJsonPath('data.user.role', 'customer')
                 ->assertJsonStructure(['data' => ['token', 'user']]);
    }

    // ── Requirement 2.6 ──────────────────────────────────────────────────────
    public function test_register_duplicate_email(): void
    {
        User::factory()->create(['email' => 'budi@example.com']);

        $response = $this->postJson('/api/auth/register', [
            'name'                  => 'Budi Lain',
            'email'                 => 'budi@example.com',
            'password'              => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(422);
    }

    // ── Requirement 2.2 ──────────────────────────────────────────────────────
    public function test_login_success(): void
    {
        User::factory()->create([
            'email'    => 'budi@example.com',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email'    => 'budi@example.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
                 ->assertJsonPath('success', true)
                 ->assertJsonStructure(['data' => ['token', 'user']]);
    }

    // ── Requirement 2.3 ──────────────────────────────────────────────────────
    public function test_login_invalid_credentials(): void
    {
        User::factory()->create([
            'email'    => 'budi@example.com',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email'    => 'budi@example.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertStatus(401)
                 ->assertJsonPath('message', 'Invalid credentials');
    }

    // ── Requirement 2.4 ──────────────────────────────────────────────────────
    public function test_logout_success(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('auth_token')->plainTextToken;

        $response = $this->withHeader('Authorization', "Bearer $token")
                         ->postJson('/api/auth/logout');

        $response->assertStatus(200)
                 ->assertJsonPath('success', true);
    }
}
