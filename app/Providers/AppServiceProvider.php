<?php

namespace App\Providers;

use Database\Seeders\ProductSeeder;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        if (config('app.env') === 'production') {
            URL::forceScheme('https');
        }

        // Auto-initialize ephemeral SQLite on serverless (e.g. Vercel /tmp/database.sqlite)
        if (
            config('database.default') === 'sqlite'
            && str_starts_with((string) config('database.connections.sqlite.database'), '/tmp/')
        ) {
            $dbPath = (string) config('database.connections.sqlite.database');
            if (! file_exists($dbPath)) {
                touch($dbPath);
            }

            if (! Schema::hasTable('products')) {
                Artisan::call('migrate', ['--force' => true]);
                (new ProductSeeder())->run();
            }
        }
    }
}
