import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { http, HttpResponse } from 'msw';
import { Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';

import { EditorWorkspace } from '@/features/editor';
import { HomeWorkspace } from '@/features/home/components/HomeWorkspace';
import { renderWithProviders } from '@/test/renderWithProviders';
import { server } from '@/test/setup';

describe('HomeWorkspace', () => {
  it('renders all home sections from MSW data and passes axe checks', async () => {
    const { container } = renderWithProviders(<HomeWorkspace />);

    expect(
      screen.getByRole('heading', { name: /turn raw videos into content worth watching/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Drop your video' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'See the Magic in Action' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Create More with AI' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Recent Projects' })).toBeInTheDocument();

    expect(await screen.findByText('Travel Reel - Sikkim')).toBeInTheDocument();
    expect(screen.getByText('Gold Centre')).toBeInTheDocument();

    const axeResults = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(axeResults.violations).toHaveLength(0);
  });

  it('dismisses the promo banner and filters projects by search query', async () => {
    const user = userEvent.setup();
    renderWithProviders(<HomeWorkspace />);

    await screen.findByText('Travel Reel - Sikkim');

    await user.click(screen.getByRole('button', { name: 'Dismiss promo banner' }));
    expect(
      screen.queryByRole('heading', { name: /turn raw videos into content worth watching/i }),
    ).not.toBeInTheDocument();

    const searchInput = screen.getByRole('searchbox', { name: /search projects and templates/i });
    expect(screen.queryByText(/⌘/)).not.toBeInTheDocument();
    expect(screen.getByText('Ctrl+K')).toBeInTheDocument();
    await user.type(searchInput, 'Gold');

    expect(screen.getByText('Gold Centre')).toBeInTheDocument();
    expect(screen.queryByText('Travel Reel - Sikkim')).not.toBeInTheDocument();
  });

  it('walks through Upload, Video Language, AI Extras, and opens Editor with selected video', async () => {
    const user = userEvent.setup({ applyAccept: false });
    renderWithProviders(
      <Routes>
        <Route path="/" element={<HomeWorkspace />} />
        <Route path="/editor" element={<EditorWorkspace />} />
      </Routes>,
    );

    await screen.findByText('Travel Reel - Sikkim');

    // Clicking "Choose file" opens Step 1 directly (no OS file picker or auto-upload)
    await user.click(screen.getByRole('button', { name: 'Choose file' }));

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveTextContent('Upload');
    expect(dialog).toHaveTextContent('Video Language');
    expect(dialog).toHaveTextContent('AI Extras');
    expect(dialog).toHaveTextContent('Editor');
    expect(dialog).toHaveTextContent(/getting your video ready for/i);
    expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled();

    // Invalid file shows inline error inside Step 1
    const fileInput = screen.getByLabelText('Browse video file');
    await user.upload(fileInput, new File(['hello'], 'notes.txt', { type: 'text/plain' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/unsupported format/i);

    // Valid file stages without auto-uploading or auto-advancing
    await user.upload(
      fileInput,
      new File(['video-bytes'], 'demo-launch.mp4', { type: 'video/mp4' }),
    );
    expect(dialog).toHaveTextContent('demo-launch.mp4');
    expect(screen.getByRole('button', { name: /continue/i })).toBeDisabled();

    // User clicks Start upload
    await user.click(screen.getByRole('button', { name: 'Start upload' }));
    await waitFor(
      () => {
        expect(screen.getByRole('button', { name: /continue/i })).toBeEnabled();
      },
      { timeout: 2000 },
    );

    // Step 1 -> Step 2 (Video Language)
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(dialog).toHaveTextContent(/choose video/i);
    expect(dialog).toHaveTextContent('Spoken language');
    expect(dialog).toHaveTextContent('Caption language');
    expect(screen.getByText('English (Auto-detect)')).toBeInTheDocument();
    expect(screen.getByText('Same as spoken')).toBeInTheDocument();

    // Step 2 -> Step 3 (AI Extras)
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(dialog).toHaveTextContent(/add/i);
    expect(dialog).toHaveTextContent('Hook boost');

    const hookSwitch = screen.getByRole('switch', { name: 'Hook boost' });
    await user.click(hookSwitch);
    expect(hookSwitch).toHaveAttribute('aria-checked', 'true');

    // Step 3 -> Step 4 (Editor Preparing screen) -> navigates to /editor
    await user.click(screen.getByRole('button', { name: /continue/i }));
    expect(dialog).toHaveTextContent(/preparing your/i);

    await waitFor(
      () => {
        expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
    expect(screen.getByText('demo-launch.mp4')).toBeInTheDocument();

    // Clicking Home returns to Home Page showing the newly created project
    await user.click(screen.getByRole('button', { name: /home/i }));
    expect(await screen.findByText('demo-launch')).toBeInTheDocument();
  }, 10000);

  it('cancels setup modal cleanly on Escape and returns to Home Page', async () => {
    const user = userEvent.setup();
    renderWithProviders(<HomeWorkspace />);

    await screen.findByText('Travel Reel - Sikkim');
    await user.click(screen.getByRole('button', { name: 'Choose file' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('renders error panel with retry when recent projects fail to load', async () => {
    server.use(
      http.get('/api/home/overview', () => {
        return HttpResponse.json({ message: 'Mock server error' }, { status: 500 });
      }),
    );

    renderWithProviders(<HomeWorkspace />);

    expect(await screen.findByText('Could not load recent projects')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });
});
