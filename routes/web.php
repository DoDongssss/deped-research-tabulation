<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\JudgeController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
})->name('home');

Route::get('/welcome', function () {
    return Inertia::render('welcome');
})->middleware(['auth', 'verified'])->name('welcome');

Route::get('/dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Judge routes
Route::prefix('judge')->name('judge.')->group(function () {
    Route::get('/', [JudgeController::class, 'index'])->name('dashboard');
    Route::get('/presentations/{presentation}/score', [JudgeController::class, 'showScoringForm'])->name('scoring-form');
    Route::post('/presentations/{presentation}/score', [JudgeController::class, 'submitScore'])->name('submit-score');
    Route::post('/presentations/{presentation}/draft', [JudgeController::class, 'saveDraft'])->name('save-draft');
    Route::get('/drafts', [JudgeController::class, 'getDrafts'])->name('get-drafts');
    Route::get('/presentations/{presentation}/view-score', [JudgeController::class, 'viewScore'])->name('view-score');
});

// Admin routes
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'index'])->name('dashboard');
    Route::get('/themes', [AdminController::class, 'themes'])->name('themes');
    Route::post('/themes', [AdminController::class, 'storeTheme'])->name('store-theme');
    Route::put('/themes/{theme}', [AdminController::class, 'updateTheme'])->name('update-theme');
    Route::delete('/themes/{theme}', [AdminController::class, 'deleteTheme'])->name('delete-theme');
    
    Route::get('/judges', [AdminController::class, 'judges'])->name('judges');
    Route::post('/judges', [AdminController::class, 'storeJudge'])->name('store-judge');
    Route::put('/judges/{judge}', [AdminController::class, 'updateJudge'])->name('update-judge');
    Route::delete('/judges/{judge}', [AdminController::class, 'deleteJudge'])->name('delete-judge');
    
    Route::get('/contestants', [AdminController::class, 'contestants'])->name('contestants');
    Route::get('/contestants/{contestant}', [AdminController::class, 'getContestant'])->name('get-contestant');
    Route::post('/contestants', [AdminController::class, 'storeContestant'])->name('store-contestant');
    Route::put('/contestants/{contestant}', [AdminController::class, 'updateContestant'])->name('update-contestant');
    
    Route::delete('/contestants/{contestant}', [AdminController::class, 'deleteContestant'])->name('delete-contestant');
    Route::get('/themes/{theme}/results', [AdminController::class, 'themeResults'])->name('theme-results');
    Route::get('/themes/{theme}/print-report', [AdminController::class, 'printThemeReport'])->name('print-theme-report');
    Route::get('/themes/{theme}/winners-pdf', [AdminController::class, 'generateThemeWinnersPDF'])->name('generate-theme-winners-pdf');
    Route::get('/category/{category}/print-report', [AdminController::class, 'printCategoryReport'])->where('category', '.*')->name('print-category-report');
    Route::get('/results', [AdminController::class, 'results'])->name('results');
    Route::get('/overall-results', [AdminController::class, 'overallResults'])->name('overall-results');
    Route::get('/generate-overall-results-pdf', [AdminController::class, 'generateOverallResultsPDF'])->name('generate-overall-results-pdf');
    Route::get('/generate-winners-pdf', [AdminController::class, 'generateWinnersPDF'])->name('generate-winners-pdf');
    Route::get('/generate-top3-winners-pdf', [AdminController::class, 'generateTop3WinnersPDF'])->name('generate-top3-winners-pdf');
    Route::get('/generate-municipalities-ranking-pdf', [AdminController::class, 'generateMunicipalitiesRankingPDF'])->name('generate-municipalities-ranking-pdf');
    Route::get('/themes/{theme}/judge-scores-pdf', [AdminController::class, 'generateJudgeScoresPDF'])->name('generate-judge-scores-pdf');
    Route::get('/judge-scores', [AdminController::class, 'judgeScores'])->name('judge-scores');
    Route::post('/themes/{theme}/calculate-results', [AdminController::class, 'calculateThemeResults'])->name('calculate-theme-results');
    Route::get('/themes/{theme}/calculate-status', [AdminController::class, 'getThemeCalculationStatus'])->name('get-theme-calculation-status');
    Route::post('/calculate-overall-rankings', [AdminController::class, 'calculateOverallRankings'])->name('calculate-overall-rankings');
    Route::get('/calculate-overall-rankings-status', [AdminController::class, 'getCalculationStatus'])->name('calculate-overall-rankings-status');
});

// Guest routes
Route::prefix('guest')->name('guest.')->group(function () {
    Route::get('/', [GuestController::class, 'index'])->name('dashboard');
    Route::get('/oral-results', [GuestController::class, 'oralResults'])->name('oral-results');
    Route::get('/poster-results', [GuestController::class, 'posterResults'])->name('poster-results');
    Route::get('/overall-rankings', [GuestController::class, 'overallRankings'])->name('overall-rankings');
    Route::get('/theme-results', [GuestController::class, 'themeResults'])->name('theme-results');
    Route::get('/winners', [GuestController::class, 'winners'])->name('winners');
    Route::get('/themes/{theme}/judge-scores-pdf', [GuestController::class, 'generateJudgeScoresPDF'])->name('generate-judge-scores-pdf');
});

require __DIR__.'/auth.php';
