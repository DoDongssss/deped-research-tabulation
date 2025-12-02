<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JudgeThemeAssignment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'theme_id',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Get the judge (user) assigned to this theme.
     */
    public function judge()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Get the theme assigned to this judge.
     */
    public function theme()
    {
        return $this->belongsTo(Theme::class);
    }
} 