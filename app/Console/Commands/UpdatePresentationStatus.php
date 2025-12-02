<?php

namespace App\Console\Commands;

use App\Models\Presentation;
use App\Models\JudgeScore;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class UpdatePresentationStatus extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'presentations:update-status';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Update presentation status from pending to approved for presentations that have been scored';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Updating presentation status...');

        // Get all presentations
        $presentations = Presentation::all();

        $updatedToScored = 0;
        $resetToPending = 0;

        foreach ($presentations as $presentation) {
            // Get all assigned judges for this presentation's theme
            $assignedJudges = DB::table('judge_theme_assignments')
                ->where('theme_id', $presentation->theme_id)
                ->where('is_active', true)
                ->count();

            // Get count of judges who have submitted scores for this presentation
            $scoredJudges = JudgeScore::where('presentation_id', $presentation->id)
                ->where('status', 'submitted')
                ->count();

            // Check if all assigned judges have scored
            $allJudgesScored = $assignedJudges > 0 && $scoredJudges >= $assignedJudges;

            if ($allJudgesScored && $presentation->status === 'pending') {
                // Update to scored if all judges have scored
                $presentation->update(['status' => 'scored']);
                $updatedToScored++;
                
                $this->line("Updated to scored: {$presentation->title} (ID: {$presentation->id}) - {$scoredJudges}/{$assignedJudges} judges scored");
            } elseif (!$allJudgesScored && $presentation->status === 'scored') {
                // Reset to pending if not all judges have scored but status is scored
                $presentation->update(['status' => 'pending']);
                $resetToPending++;
                
                $this->line("Reset to pending: {$presentation->title} (ID: {$presentation->id}) - {$scoredJudges}/{$assignedJudges} judges scored");
            }
        }

        $this->info("Updated {$updatedToScored} presentations from pending to scored status.");
        $this->info("Reset {$resetToPending} presentations from scored to pending status.");
        
        return Command::SUCCESS;
    }
}
