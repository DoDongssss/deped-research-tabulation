<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Theme;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        // Create Oral Presentations Category
        $oralCategory = Category::create([
            'name' => 'Oral Presentations',
            'description' => 'Oral presentation category for research presentations',
            'is_active' => true,
        ]);

        // Create Poster Presentations Category
        $posterCategory = Category::create([
            'name' => 'Poster Presentations',
            'description' => 'Poster presentation category for research presentations',
            'is_active' => true,
        ]);

        // Oral Presentation Themes
        $oralThemes = [
            'Theme 1A: Teaching and Learning',
            'Theme 1B: Teaching and Learning',
            'Theme 2: Child Protection',
            'Theme 3: Human Resource',
            'Theme 4: Governance cum Cross-Cutting Themes',
        ];

        // Poster Presentation Themes
        $posterThemes = [
            'Theme 1A: Teaching and Learning',
            'Theme 1B: Teaching and Learning',
            'Theme 2: Child Protection',
            'Theme 3: Human Resource',
            'Theme 4: Governance cum Cross-Cutting Themes',
        ];

        // Create Oral Themes
        foreach ($oralThemes as $themeName) {
            Theme::create([
                'category_id' => $oralCategory->id,
                'name' => $themeName,
                'description' => "Oral Presentation: {$themeName}",
                'is_active' => true,
            ]);
        }

        // Create Poster Themes
        foreach ($posterThemes as $themeName) {
            Theme::create([
                'category_id' => $posterCategory->id,
                'name' => $themeName,
                'description' => "Poster Presentation: {$themeName}",
                'is_active' => true,
            ]);
        }

        // Oral Presentation Criteria
        $oralCriteria = [
            [
                'name' => 'Delivery',
                'description' => 'There is a manifestation of mastery of the topic. There is observance of the elements of speech (pronunciation, enunciation, voice inflection). The presenter stimulates the interest of the listeners.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 1,
            ],
            [
                'name' => 'Logical Presentation',
                'description' => 'The study results are presented logically from context & rationale down to conclusion & recommendation. Unity and coherence are observed all through every part of the presentation. Slide decks follow the standards and are easy to comprehend.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 2,
            ],
            [
                'name' => 'Title',
                'description' => 'The title is specific/appropriate. It captures the essence (purpose, scope/respondents of the study) of the research. The title accurately portrays what the paper is about.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 3,
            ],
            [
                'name' => 'Context & Rationale',
                'description' => 'The background of the study is well-presented. The general purpose of the study is discussed comprehensively. There are at least five related literature and studies cited.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 4,
            ],
            [
                'name' => 'Research Questions/Objectives',
                'description' => 'They are clearly stated. They are aligned with the research title. The proponent contextualizes the research questions.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 5,
            ],
            [
                'name' => 'Intervention/Innovation/Strategy (IIS)',
                'description' => 'It clearly describes the IIS being initiated. The IIS is aligned and appropriate to the identified problem being undertaken. The concepts should be straight to the point and focus on essential aspects only.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 6,
            ],
            [
                'name' => 'Methodology',
                'description' => 'The research design is appropriate, and there is an explanation of why it was chosen. Data collection tools and data analysis techniques are mentioned, and they are appropriate for the data collection type. It uses appropriate sampling techniques.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 7,
            ],
            [
                'name' => 'Discussion of Results',
                'description' => 'The graphs, tables, and figures are well-labeled. The results are well-presented. The data are analyzed using appropriate statistical tools.',
                'max_points' => 15,
                'excellent_points' => 15,
                'good_points' => 12,
                'fair_points' => 10,
                'order' => 8,
            ],
            [
                'name' => 'Summary of Findings/Conclusion & Recommendation',
                'description' => 'The study has addressed any policy issue. The reflection/conclusion answers the research questions and aligned with the findings. The reflection/recommendations offer concrete solutions to the problems of the study.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 9,
            ],
            [
                'name' => 'Scientific Content',
                'description' => 'The study puts broader context/justification for research. The study discusses in a simple but concise manner. It is supported by sufficient related studies at least minimum of 5.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 10,
            ],
            [
                'name' => 'References',
                'description' => 'It observes in-text referencing. It observes proper citation. They are of varied sources.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 11,
            ],
            [
                'name' => 'Writing Mechanics',
                'description' => 'It observes correct usage of grammar. It observes correct spelling. The sentences are short, clear, and free of necessary jargon.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 12,
            ],
        ];

        // Poster Presentation Criteria
        $posterCriteria = [
            [
                'name' => 'First Impression',
                'description' => 'The color schemes used are easy on the eye. The font size or style is easily readable. The poster stimulates interest and discussion.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 1,
            ],
            [
                'name' => 'Layout',
                'description' => 'It is easy to follow the sequence in the poster. There is a good flow of information (logical layout). The layout is appropriate.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 2,
            ],
            [
                'name' => 'Writing Mechanics',
                'description' => 'It observes correct usage of grammar. It observes correct spelling. The sentences are short, clear, and free of necessary jargon.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 3,
            ],
            [
                'name' => 'Title',
                'description' => 'The title is specific/appropriate. It captures the essence (purpose, scope, and respondents of the study) of the research. The title accurately portrays what the paper is about.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 4,
            ],
            [
                'name' => 'Abstract',
                'description' => 'The research purpose is clearly stated. The methodology is presented well. The general findings are summarized as well as reflection/conclusion and recommendation.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 5,
            ],
            [
                'name' => 'Context & Rationale',
                'description' => 'The background of the study is well-presented. The general purpose of the study is discussed comprehensively. There are at least five related literature and studies cited.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 6,
            ],
            [
                'name' => 'Research Questions/Objectives',
                'description' => 'They are clearly stated. They are aligned with the research title. The proponent contextualizes the research questions.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 7,
            ],
            [
                'name' => 'Intervention, Innovation & Strategy (IIS)',
                'description' => 'It clearly describes the IIS being initiated. The IIS is aligned and appropriate to the identified problem being undertaken. The concepts should be straight to the point and focus on essential aspects only.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 8,
            ],
            [
                'name' => 'Methodology',
                'description' => 'The research design is appropriate and there is an explanation why it is chosen. Data collection tools and data analysis techniques are mentioned, and they are appropriate for the data collection type. It uses appropriate sampling techniques.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 9,
            ],
            [
                'name' => 'Discussion of Results',
                'description' => 'The graphs, tables, and figures are well-labeled. The results are well-presented. The data are analyzed using appropriate statistical tools.',
                'max_points' => 15,
                'excellent_points' => 15,
                'good_points' => 12,
                'fair_points' => 10,
                'order' => 10,
            ],
            [
                'name' => 'Reflection/Conclusion & Recommendation',
                'description' => 'The study has addressed any policy issue. The reflection/conclusion answers the research questions and is aligned with the findings. The reflection/recommendations offer concrete solutions to the problems of the study.',
                'max_points' => 10,
                'excellent_points' => 10,
                'good_points' => 9,
                'fair_points' => 8,
                'order' => 11,
            ],
            [
                'name' => 'Scientific Content',
                'description' => 'The study puts broader context/justification for the research. The study discusses in a simple but concise manner. Sufficient related studies support it.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 12,
            ],
            [
                'name' => 'References',
                'description' => 'It observes in-text referencing. It observes proper citation. They are of varied sources.',
                'max_points' => 5,
                'excellent_points' => 5,
                'good_points' => 4,
                'fair_points' => 3,
                'order' => 13,
            ],
        ];

        // Create Oral Criteria
        foreach ($oralCriteria as $criterion) {
            \App\Models\Criterion::create(array_merge($criterion, ['category_id' => $oralCategory->id]));
        }

        // Create Poster Criteria
        foreach ($posterCriteria as $criterion) {
            \App\Models\Criterion::create(array_merge($criterion, ['category_id' => $posterCategory->id]));
        }
    }
} 