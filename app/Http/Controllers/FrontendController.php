<?php

namespace App\Http\Controllers;

use App\Models\Inquiry;
use App\Models\JobApplication;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FrontendController extends Controller
{
    public function home()
    {
        return Inertia::render('Frontend/HomePage');
    }

    public function about()
    {
        return Inertia::render('Frontend/AboutPage');
    }

    public function services()
    {
        return Inertia::render('Frontend/ServicesPage');
    }

    public function applyForm()
    {
        return Inertia::render('Frontend/ApplyPage');
    }

    public function applySubmit(Request $request)
    {
        $validated = $request->validate([
            'name'       => 'required|string|max:255',
            'email'      => 'required|email|max:255',
            'phone'      => 'required|string|max:30',
            'position'   => 'nullable|string|max:255',
            'experience' => 'nullable|string|max:100',
            'country'    => 'nullable|string|max:100',
            'message'    => 'nullable|string|max:2000',
            'cv'         => 'nullable|file|mimes:pdf,doc,docx|max:5120',
        ]);

        $cvPath = null;
        if ($request->hasFile('cv')) {
            $cvPath = $request->file('cv')->store('cvs', 'public');
        }

        JobApplication::create([
            ...$validated,
            'cv_path' => $cvPath,
        ]);

        return redirect()->route('apply')
            ->with('success', 'Your application has been submitted successfully. We will contact you soon!');
    }

    public function contactForm()
    {
        return Inertia::render('Frontend/ContactPage');
    }

    public function contactSubmit(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'phone'   => 'nullable|string|max:30',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:3000',
        ]);

        Inquiry::create($validated);

        return redirect()->route('contact')
            ->with('success', 'Your message has been sent. We will reply within 1-2 business days.');
    }
}
