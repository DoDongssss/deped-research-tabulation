<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Presentation extends Model
{
    use HasFactory;

    protected $fillable = [
        'theme_id',
        'title',
        'abstract',
        'presenter_name',
        'presenter_email',
        'institution',
        'description',
        'file_path',
        'status',
    ];

    protected $casts = [
        'status' => 'string',
    ];

    /**
     * Get the theme that owns the presentation.
     */
    public function theme()
    {
        return $this->belongsTo(Theme::class);
    }

    /**
     * Get the judge scores for this presentation.
     */
    public function judgeScores()
    {
        return $this->hasMany(JudgeScore::class);
    }

    /**
     * Get the final result for this presentation.
     */
    public function finalResult()
    {
        return $this->hasOne(FinalResult::class);
    }
} 