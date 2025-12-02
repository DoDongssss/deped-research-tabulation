<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FinalResult extends Model
{
    use HasFactory;

    protected $fillable = [
        'presentation_id',
        'average_score',
        'total_judges_scored',
        'rank_in_theme',
        'rank_overall',
        'judge_scores',
        'status',
    ];

    protected $casts = [
        'average_score' => 'float',
        'total_judges_scored' => 'integer',
        'rank_in_theme' => 'integer',
        'rank_overall' => 'integer',
        'judge_scores' => 'array',
        'status' => 'string',
    ];

    /**
     * Get the presentation that owns the result.
     */
    public function presentation()
    {
        return $this->belongsTo(Presentation::class);
    }
} 