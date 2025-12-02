<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasRoles;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'institution',
        'phone',
        'is_active',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
        ];
    }

    /**
     * Get the themes assigned to this judge.
     */
    public function assignedThemes()
    {
        return $this->belongsToMany(Theme::class, 'judge_theme_assignments')
            ->withTimestamps();
    }

    /**
     * Get the scores given by this judge.
     */
    public function judgeScores()
    {
        return $this->hasMany(JudgeScore::class);
    }

    /**
     * Check if user is a judge.
     */
    public function isJudge(): bool
    {
        return $this->hasRole('judge');
    }

    /**
     * Check if user is an admin.
     */
    public function isAdmin(): bool
    {
        return $this->hasRole('admin');
    }

    /**
     * Check if user is a guest.
     */
    public function isGuest(): bool
    {
        return $this->hasRole('guest');
    }
}
