<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Call seeders in order
        $this->call([
            RoleSeeder::class,
            CategorySeeder::class,
            ContestantSeeder::class,
            JudgeSeeder::class,
        ]);

        // Create default admin user
        \App\Models\User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@deped.gov.ph',
            'municipality' => 'Department of Education',
            'phone' => '09123456789',
            'is_active' => true,
        ])->assignRole('admin');

        // Create default guest user
        \App\Models\User::factory()->create([
            'name' => 'Guest User',
            'email' => 'guest@deped.gov.ph',
            'municipality' => 'Public',
            'phone' => '09123456790',
            'is_active' => true,
        ])->assignRole('guest');
    }
}
