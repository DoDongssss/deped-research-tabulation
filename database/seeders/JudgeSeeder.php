<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Theme;
use App\Models\JudgeThemeAssignment;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class JudgeSeeder extends Seeder
{
    public function run(): void
    {
        $judgeRole = Role::where('name', 'judge')->first();
        $themes = Theme::all();

        // Define judge assignments by specific theme
        $judgeAssignments = [
            // Oral Presentations
            'Theme 1A: Teaching and Learning' => [
                ['name' => 'Dr. Juvy S. Reyes', 'email' => 'juvy.reyes@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456701'],
                ['name' => 'Dr. Lynou R. Zacal', 'email' => 'lynou.zacal@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456702'],
                ['name' => 'Dr. Maria Theresa P. Pelones', 'email' => 'maria.pelones@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456703'],
            ],
            'Theme 1B: Teaching and Learning' => [
                ['name' => 'Dr. Diane Mae U. Lozano', 'email' => 'diane.lozano@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456704'],
                ['name' => 'Dr. Mildred F. Accad', 'email' => 'mildred.accad@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456705'],
                ['name' => 'Dr. Jay D. Buscano', 'email' => 'jay.buscano@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456706'],
            ],
            'Theme 2: Child Protection' => [
                ['name' => 'Dr. Noemi B. Silva', 'email' => 'noemi.silva@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456707'],
                ['name' => 'Atty. John Rey L. Villalon', 'email' => 'john.villalon@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456708'],
                ['name' => 'Dr. Jun Y. Badie', 'email' => 'jun.badie@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456709'],
            ],
            'Theme 3: Human Resource' => [
                ['name' => 'Dr. Ma. Lulu L. Loyola', 'email' => 'lulu.loyola@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456710'],
                ['name' => 'Dr. Leonora F. Gio', 'email' => 'leonora.gio@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456711'],
                ['name' => 'Joseph Russel M. Farnazo', 'email' => 'joseph.farnazo@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456712'],
            ],
            'Theme 4: Governance cum Cross-Cutting Themes' => [
                ['name' => 'Dr. Andres O. Magallanes, Jr.', 'email' => 'andres.magallanes@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456713'],
                ['name' => 'Ell June S. Abucay', 'email' => 'ell.abucay@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456714'],
                ['name' => 'Dr. Ma. Magdalena F. Cobrador', 'email' => 'magdalena.cobrador@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456715'],
            ],
        ];

        // Create judges and assign them to their specific themes
        foreach ($judgeAssignments as $themeName => $judges) {
            // Find the theme
            $theme = $themes->where('name', $themeName)->first();
            
            if ($theme) {
                foreach ($judges as $judgeData) {
                    // Create the judge
                    $judge = User::create([
                        'name' => $judgeData['name'],
                        'email' => $judgeData['email'],
                        'password' => Hash::make('password'),
                        'municipality' => $judgeData['municipality'],
                        'phone' => $judgeData['phone'],
                        'is_active' => true,
                        'email_verified_at' => now(),
                    ]);
                    
                    // Assign judge role
                    $judge->assignRole($judgeRole);
                    
                    // Assign judge to the specific theme
                    JudgeThemeAssignment::create([
                        'user_id' => $judge->id,
                        'theme_id' => $theme->id,
                        'is_active' => true,
                    ]);
                }
            }
        }

        // Now handle Poster Presentation judges (separate themes with same names)
        $posterJudgeAssignments = [
            'Theme 1A: Teaching and Learning' => [
                ['name' => 'Dr. Shienalyn L. Antenor', 'email' => 'shienalyn.antenor@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456716'],
                ['name' => 'Dr. Skeezer John B. Paz', 'email' => 'skeezer.paz@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456717'],
                ['name' => 'Juliet A. Castañas', 'email' => 'juliet.castanas@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456718'],
            ],
            'Theme 1B: Teaching and Learning' => [
                ['name' => 'Dr. Sheila B. Roma', 'email' => 'sheila.roma@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456719'],
                ['name' => 'Rean May C. Galang', 'email' => 'rean.galang@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456720'],
                ['name' => 'Dr. Wilter C. Friales', 'email' => 'wilter.friales@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456721'],
            ],
            'Theme 2: Child Protection' => [
                ['name' => 'Dr. Cornelio R. Rollo', 'email' => 'cornelio.rollo@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456722'],
                ['name' => 'Atty. Salvador S. Rodel', 'email' => 'salvador.rodel@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456723'],
                ['name' => 'Atty. Princess Rosshien L. Hortal', 'email' => 'princess.hortal@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456724'],
            ],
            'Theme 3: Human Resource' => [
                ['name' => 'Dr. John Michael P. Castino', 'email' => 'john.castino@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456725'],
                ['name' => 'Ruemar De Lima', 'email' => 'ruemar.delima@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456726'],
                ['name' => 'Rhea B. Javier', 'email' => 'rhea.javier@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456727'],
            ],
            'Theme 4: Governance cum Cross-Cutting Themes' => [
                ['name' => 'Dr. Jovar G. Pantao', 'email' => 'jovar.pantao@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456728'],
                ['name' => 'Dr. Michael A. Poblador', 'email' => 'michael.poblador@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456729'],
                ['name' => 'Raffy G. Herrera', 'email' => 'raffy.herrera@deped.gov.ph', 'municipality' => 'Department of Education', 'phone' => '09123456730'],
            ],
        ];

        // Create poster judges and assign them to their specific themes
        foreach ($posterJudgeAssignments as $themeName => $judges) {
            // Find the poster theme (same name but different category)
            $theme = $themes->where('name', $themeName)->where('category.name', 'Poster Presentations')->first();
            
            if ($theme) {
                foreach ($judges as $judgeData) {
                    // Create the judge
                    $judge = User::create([
                        'name' => $judgeData['name'],
                        'email' => $judgeData['email'],
                        'password' => Hash::make('password'),
                        'municipality' => $judgeData['municipality'],
                        'phone' => $judgeData['phone'],
                        'is_active' => true,
                        'email_verified_at' => now(),
                    ]);
                    
                    // Assign judge role
                    $judge->assignRole($judgeRole);
                    
                    // Assign judge to the specific theme
                    JudgeThemeAssignment::create([
                        'user_id' => $judge->id,
                        'theme_id' => $theme->id,
                        'is_active' => true,
                    ]);
                }
            }
        }
    }
} 