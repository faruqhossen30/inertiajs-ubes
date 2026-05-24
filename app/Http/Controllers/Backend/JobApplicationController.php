<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JobApplicationController extends Controller
{
    public function index()
    {
        $applications = JobApplication::latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Backend/JobApplication/Index', [
            'applications' => $applications,
        ]);
    }

    public function update(Request $request, JobApplication $jobApplication)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,reviewed,shortlisted,rejected',
        ]);

        $jobApplication->update($validated);

        return back()->with('success', 'Status updated successfully.');
    }

    public function destroy(JobApplication $jobApplication)
    {
        $jobApplication->delete();
        return back()->with('success', 'Application deleted successfully.');
    }
}
