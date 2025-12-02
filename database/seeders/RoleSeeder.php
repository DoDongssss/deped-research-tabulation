<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // Create roles
        $admin = Role::create(['name' => 'admin']);
        $judge = Role::create(['name' => 'judge']);
        $guest = Role::create(['name' => 'guest']);

        // Create permissions
        $permissions = [
            // Admin permissions
            'manage_categories',
            'manage_themes',
            'manage_criteria',
            'manage_presentations',
            'manage_judges',
            'assign_judges',
            'view_all_results',
            'export_results',
            
            // Judge permissions
            'view_assigned_themes',
            'score_presentations',
            'view_own_scores',
            
            // Guest permissions
            'view_results',
            'view_public_results',
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
        }

        // Assign permissions to roles
        $admin->givePermissionTo($permissions);
        
        $judge->givePermissionTo([
            'view_assigned_themes',
            'score_presentations',
            'view_own_scores',
        ]);
        
        $guest->givePermissionTo([
            'view_results',
            'view_public_results',
        ]);
    }
} 