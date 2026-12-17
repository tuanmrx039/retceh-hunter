<?php

namespace Tests\Feature;

use Database\Seeders\ProductSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StoreTest extends TestCase
{
    use RefreshDatabase;

    public function test_homepage_renders_store_with_seeded_products(): void
    {
        $this->seed(ProductSeeder::class);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Retceh Hunter');
        $response->assertSee('Sistem Kasir POS');
        $response->assertSee(asset('css/retceh.css'));
        $response->assertSee(asset('js/retceh.js'));
    }

    public function test_products_api_returns_and_filters_products(): void
    {
        $this->seed(ProductSeeder::class);

        $this->getJson('/api/products')
            ->assertOk()
            ->assertJsonCount(8, 'data');

        $this->getJson('/api/products?category=mobile')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.cat', 'mobile');
    }

    public function test_user_can_register_logout_and_login(): void
    {
        $registerResponse = $this->postJson('/register', [
            'name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'password' => 'secret123',
        ]);

        $registerResponse->assertCreated()
            ->assertJsonPath('user.name', 'Budi Santoso');
        $this->assertAuthenticated();

        $this->postJson('/logout')->assertOk();
        $this->assertGuest();

        $this->postJson('/login', [
            'email' => 'budi@example.com',
            'password' => 'secret123',
        ])->assertOk()
            ->assertJsonPath('user.email', 'budi@example.com');
        $this->assertAuthenticated();
    }
}
