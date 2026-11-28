import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { EditorWorkspace } from '@/features/editor/components/EditorWorkspace';
import { renderWithProviders } from '@/test/renderWithProviders';

describe('EditorWorkspace', () => {
  it('renders Figma editor top bar, warning banner, canvas, tracks, dock, and passes axe checks', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<EditorWorkspace />, {
      initialEntries: ['/editor'],
    });

    expect(screen.getByRole('button', { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
    expect(screen.getByText("You're out of minutes")).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Get minutes' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Preview' })).toBeInTheDocument();

    expect(screen.getAllByText('Video').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Captions').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('SFX')).toBeInTheDocument();
    expect(screen.getByText('Music')).toBeInTheDocument();
    expect(screen.getByText('Effects')).toBeInTheDocument();
    expect(screen.getByText('B-roll')).toBeInTheDocument();
    expect(screen.getByText('300ZX')).toBeInTheDocument();
    expect(screen.getByRole('toolbar', { name: 'Editor tools' })).toBeInTheDocument();

    const axeResults = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(axeResults.violations).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: 'Delete selected caption' }));
    expect(screen.queryByRole('button', { name: 'this' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(screen.getByRole('button', { name: 'this' })).toBeInTheDocument();
  });

  it('opens Captions sidebar with Styles, Fonts, and Adjust tabs and applies a style to entire video', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    // Initially quick options (Styles/Fonts/Adjust) are hidden until Captions is clicked
    expect(screen.queryByRole('group', { name: 'Caption quick options' })).not.toBeInTheDocument();

    // Click Captions in bottom dock -> reveals Styles/Fonts/Adjust options AND opens right sidebar
    await user.click(screen.getByRole('button', { name: 'Captions' }));

    const quickOptions = screen.getByRole('group', { name: 'Caption quick options' });
    expect(within(quickOptions).getByRole('button', { name: 'Styles' })).toBeInTheDocument();
    expect(within(quickOptions).getByRole('button', { name: 'Fonts' })).toBeInTheDocument();
    expect(within(quickOptions).getByRole('button', { name: 'Adjust' })).toBeInTheDocument();

    const activeSidebar = await screen.findByRole('complementary', {
      name: 'Captions customization panel',
    });

    expect(within(activeSidebar).getByRole('tab', { name: /styles/i })).toBeInTheDocument();
    expect(within(activeSidebar).getByRole('tab', { name: /fonts/i })).toBeInTheDocument();
    expect(within(activeSidebar).getByRole('tab', { name: /adjust/i })).toBeInTheDocument();
    expect(within(activeSidebar).getByText('List of Effects')).toBeInTheDocument();

    // Select Highlight style -> opens "Apply this style?" modal
    await user.click(within(activeSidebar).getByRole('button', { name: 'Select Highlight style' }));

    const modal = await screen.findByRole('dialog');
    expect(modal).toHaveTextContent('Apply this style?');
    expect(modal).toHaveTextContent('Apply to the entire video');
    expect(modal).toHaveTextContent('Apply only to the selected word/s.');

    // Entire video is selected by default -> click Apply Style finishes flow
    await user.click(screen.getByRole('button', { name: /apply style/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('enters Word-Selection mode when Apply only to selected word/s is chosen and applies style to picked words', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    await user.click(screen.getByRole('button', { name: 'Captions' }));

    const activeSidebar = await screen.findByRole('complementary', {
      name: 'Captions customization panel',
    });

    await user.click(
      within(activeSidebar).getByRole('button', { name: 'Select Typewriter style' }),
    );

    expect(await screen.findByRole('dialog')).toHaveTextContent('Apply this style?');
    await user.click(screen.getByRole('radio', { name: /apply only to the selected word\/s/i }));
    await user.click(screen.getByRole('button', { name: /apply style/i }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Word-Selection Mode UI is visible
    expect(
      screen.getByText(/select the word\/s you want to apply the style\?/i),
    ).toBeInTheDocument();
    expect(screen.getByText('1 word selected')).toBeInTheDocument();

    // Click another word on the timeline ("Nissan") -> now 2 words selected
    await user.click(screen.getByRole('button', { name: 'Nissan' }));
    expect(screen.getByText('2 words selected')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /apply style to 2 words/i }));
    expect(
      screen.queryByText(/select the word\/s you want to apply the style\?/i),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('toolbar', { name: 'Editor tools' })).toBeInTheDocument();
  });

  it('keeps main dock visible without scrolling and reveals Styles/Fonts/Adjust only when Captions is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    expect(screen.getByRole('toolbar', { name: 'Editor tools' })).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Caption quick options' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Captions' }));

    const quickOptions = screen.getByRole('group', { name: 'Caption quick options' });
    expect(within(quickOptions).getByRole('button', { name: 'Styles' })).toBeInTheDocument();
    expect(within(quickOptions).getByRole('button', { name: 'Fonts' })).toBeInTheDocument();
    expect(within(quickOptions).getByRole('button', { name: 'Adjust' })).toBeInTheDocument();

    // Clicking Captions again closes the options and sidebar cleanly
    await user.click(screen.getByRole('button', { name: 'Captions' }));
    expect(screen.queryByRole('group', { name: 'Caption quick options' })).not.toBeInTheDocument();
  });

  it('opens Export and Get minutes dialogs', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    await user.click(screen.getByRole('button', { name: 'Export' }));
    expect(await screen.findByRole('dialog')).toHaveTextContent('Export Captioned Video');
    await user.keyboard('{Escape}');

    await user.click(screen.getByRole('button', { name: 'Get minutes' }));
    expect(await screen.findByRole('dialog')).toHaveTextContent('Upgrade ClipCaption Plan');
  });

  it('supports complete Fonts tab search, filter, scope dialog, and word-selection flow', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    await user.click(screen.getByRole('button', { name: 'Captions' }));
    const quickOptions = screen.getByRole('group', { name: 'Caption quick options' });
    await user.click(within(quickOptions).getByRole('button', { name: 'Fonts' }));

    const activeSidebar = await screen.findByRole('complementary', {
      name: 'Captions customization panel',
    });

    // Search and category pills work inside Fonts tab
    const searchInput = within(activeSidebar).getByPlaceholderText('Search fonts');
    await user.type(searchInput, 'Archivo');
    expect(within(activeSidebar).getByText('Archivo Black')).toBeInTheDocument();
    expect(within(activeSidebar).queryByText('Source Serif')).not.toBeInTheDocument();
    await user.clear(searchInput);

    await user.click(within(activeSidebar).getByRole('button', { name: 'Handwritten' }));
    expect(within(activeSidebar).getByText('Pacifico')).toBeInTheDocument();
    await user.click(within(activeSidebar).getByRole('button', { name: 'All' }));

    await user.click(within(activeSidebar).getByRole('button', { name: /Archivo Black/i }));
    await user.click(within(activeSidebar).getByRole('button', { name: /Apply Font/i }));

    // Apply this font? modal -> Entire video
    const fontModal = await screen.findByRole('dialog');
    expect(fontModal).toHaveTextContent('Apply this font?');
    expect(fontModal).toHaveTextContent('Choose where you want to use this font style');
    await user.click(within(fontModal).getByRole('button', { name: /Apply Font/i }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Now test Apply only to the selected word/s. for font
    await user.click(within(activeSidebar).getByRole('button', { name: /Pacifico/i }));
    await user.click(within(activeSidebar).getByRole('button', { name: /Apply Font/i }));

    const scopeModal = await screen.findByRole('dialog');
    await user.click(
      within(scopeModal).getByRole('radio', { name: /apply only to the selected word\/s/i }),
    );
    await user.click(within(scopeModal).getByRole('button', { name: /Apply Font/i }));

    expect(
      screen.getByText(/select the word\/s you want to apply the font\?/i),
    ).toBeInTheDocument();
    expect(screen.getByText('1 word selected')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Nissan' }));
    expect(screen.getByText('2 words selected')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /apply font to 2 words/i }));
    expect(
      screen.queryByText(/select the word\/s you want to apply the font\?/i),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('toolbar', { name: 'Editor tools' })).toBeInTheDocument();
  });

  it('supports Adjust tab Typography, Color, Effects controls and Reset adjustments inside scrollable sidebar', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    await user.click(screen.getByRole('button', { name: 'Captions' }));
    const quickOptions = screen.getByRole('group', { name: 'Caption quick options' });
    await user.click(within(quickOptions).getByRole('button', { name: 'Adjust' }));

    const activeSidebar = await screen.findByRole('complementary', {
      name: 'Captions customization panel',
    });

    // Only right sidebar body handles independent overflow-y scrolling
    expect(within(activeSidebar).getByTestId('captions-sidebar-scroll')).toHaveClass(
      'overflow-y-auto',
    );

    // Typography section controls
    await user.click(within(activeSidebar).getByRole('button', { name: 'Align left' }));
    await user.selectOptions(within(activeSidebar).getByLabelText('Weight'), '700');
    await user.selectOptions(within(activeSidebar).getByLabelText('Font Size'), '56');

    expect(within(activeSidebar).getByLabelText('Weight')).toHaveValue('700');
    expect(within(activeSidebar).getByLabelText('Font Size')).toHaveValue('56');

    // Color swatch + HEX input
    await user.click(within(activeSidebar).getByRole('button', { name: 'Select color #F7CF2D' }));
    expect(within(activeSidebar).getByLabelText('HEX')).toHaveValue('#F7CF2D');

    // Effects toggle
    const shadowSwitch = within(activeSidebar).getByRole('switch', { name: 'Shadow' });
    expect(shadowSwitch).toHaveAttribute('aria-checked', 'true');
    await user.click(shadowSwitch);
    expect(shadowSwitch).toHaveAttribute('aria-checked', 'false');

    // Reset adjustments restores defaults
    await user.click(within(activeSidebar).getByRole('button', { name: 'Reset adjustments' }));
    expect(within(activeSidebar).getByLabelText('Font Size')).toHaveValue('48');
    expect(within(activeSidebar).getByLabelText('HEX')).toHaveValue('#FFFFFF');
    expect(shadowSwitch).toHaveAttribute('aria-checked', 'true');
  });

  it('opens Video Settings and switches to Hook Text sub-panel when Hook text is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    // Click Video in bottom dock -> shows Hook/Effects/B-roll/Color quick menu & opens Video Settings sidebar
    await user.click(screen.getByRole('button', { name: 'Video' }));

    const videoQuickMenu = screen.getByRole('group', { name: 'Video quick options' });
    expect(within(videoQuickMenu).getByRole('button', { name: /hook/i })).toBeInTheDocument();
    expect(within(videoQuickMenu).getByRole('button', { name: /effects/i })).toBeInTheDocument();
    expect(within(videoQuickMenu).getByRole('button', { name: /b-roll/i })).toBeInTheDocument();
    expect(within(videoQuickMenu).getByRole('button', { name: /color/i })).toBeInTheDocument();

    const videoSidebar = await screen.findByRole('complementary', {
      name: 'Video Settings panel',
    });
    expect(within(videoSidebar).getByText('Add Hook')).toBeInTheDocument();
    expect(
      within(videoSidebar).getByRole('button', { name: /select knockout hook template/i }),
    ).toBeInTheDocument();

    // Click Hook's text ("Choose phrases or enter your own") -> opens Hook's Text view in sidebar
    await user.click(
      within(videoSidebar).getByRole('button', { name: /choose phrases or enter your own/i }),
    );

    const hookTextSidebar = await screen.findByRole('complementary', {
      name: "Hook's Text panel",
    });
    expect(within(hookTextSidebar).getByText('AI IDEAS')).toBeInTheDocument();

    const secondIdea = within(hookTextSidebar).getByRole('radio', {
      name: 'Can the white car beat yellow?',
    });
    await user.click(secondIdea);
    expect(within(hookTextSidebar).getByRole('button', { name: /edit/i })).toBeInTheDocument();

    // Back returns to Video Settings with the selected hook phrase shown
    await user.click(
      within(hookTextSidebar).getByRole('button', { name: 'Back to Video Settings' }),
    );
    const returnedSidebar = await screen.findByRole('complementary', {
      name: 'Video Settings panel',
    });
    expect(
      within(returnedSidebar).getByRole('button', { name: 'Can the white car beat yellow?' }),
    ).toBeInTheDocument();
  });

  it('supports Video Effects cards with Auto zoom and complete Add B-Roll modal flow', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    await user.click(screen.getByRole('button', { name: 'Video' }));
    const videoQuickMenu = screen.getByRole('group', { name: 'Video quick options' });

    // Open Effects tab
    await user.click(within(videoQuickMenu).getByRole('button', { name: /effects/i }));
    const videoSidebar = await screen.findByRole('complementary', {
      name: 'Video Settings panel',
    });
    expect(within(videoSidebar).getByText('List of Effects')).toBeInTheDocument();
    expect(
      within(videoSidebar).getByRole('button', { name: /select light freak effect/i }),
    ).toBeInTheDocument();
    expect(within(videoSidebar).getByRole('switch', { name: 'Auto zoom' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(within(videoSidebar).getByRole('img', { name: 'AI feature' })).toBeInTheDocument();

    await user.click(within(videoSidebar).getByRole('button', { name: /select vhs effect/i }));
    expect(
      within(videoSidebar).getByRole('button', { name: /select vhs effect/i }),
    ).toHaveAttribute('aria-pressed', 'true');

    // Open B-Roll tab -> check description and "+ Add B-roll" flow
    await user.click(within(videoSidebar).getByRole('tab', { name: /b-roll/i }));
    expect(within(videoSidebar).getByText(/cutaway footage/i)).toBeInTheDocument();

    await user.click(within(videoSidebar).getByRole('button', { name: /\+ add b-roll/i }));
    const brollModal = await screen.findByRole('dialog');
    expect(brollModal).toHaveTextContent('Add B-Roll');

    // Switch between Library and My Uploads tabs
    await user.click(within(brollModal).getByRole('tab', { name: /my uploads/i }));
    expect(within(brollModal).getByRole('button', { name: /\+ upload/i })).toBeInTheDocument();

    await user.click(within(brollModal).getByRole('tab', { name: /library/i }));
    await user.click(
      within(brollModal).getByRole('button', { name: /select library clip nissan 300zx closeup/i }),
    );

    // Step 2: Layout options + Swap B-roll video
    expect(brollModal).toHaveTextContent('Layout of this video?');
    expect(
      within(brollModal).getByRole('button', { name: 'Swap B-roll video' }),
    ).toBeInTheDocument();
    await user.click(within(brollModal).getByRole('radio', { name: 'Split Screen' }));
    await user.click(within(brollModal).getByRole('button', { name: /add b-roll/i }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    expect(within(videoSidebar).getByText('Nissan 300ZX Closeup')).toBeInTheDocument();
    expect(within(videoSidebar).getByText('Split Screen')).toBeInTheDocument();
  });

  it('supports Video Color sliders/presets and Audio Settings panel from bottom dock', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    // Open Video -> Color tab
    await user.click(screen.getByRole('button', { name: 'Video' }));
    const videoQuickMenu = screen.getByRole('group', { name: 'Video quick options' });
    await user.click(within(videoQuickMenu).getByRole('button', { name: /color/i }));

    const videoSidebar = await screen.findByRole('complementary', {
      name: 'Video Settings panel',
    });
    expect(
      within(videoSidebar).getByText('Do you want to add colors in your video?'),
    ).toBeInTheDocument();
    expect(
      within(videoSidebar).getByRole('button', { name: /select auto color preset/i }),
    ).toBeInTheDocument();
    expect(within(videoSidebar).getByLabelText('Brightness')).toHaveValue('0');
    expect(within(videoSidebar).getByLabelText('Tint')).toHaveValue('0');

    await user.click(
      within(videoSidebar).getByRole('button', { name: /select pop color preset/i }),
    );
    expect(within(videoSidebar).getByLabelText('Saturation')).toHaveValue('24');

    // Open Audio Settings from bottom dock Audio button
    await user.click(screen.getByRole('button', { name: 'Audio' }));
    const audioSidebar = await screen.findByRole('complementary', {
      name: 'Audio Settings panel',
    });
    expect(within(audioSidebar).getByText('Background music')).toBeInTheDocument();
    expect(within(audioSidebar).getAllByRole('img', { name: 'AI feature' })).toHaveLength(2);
    expect(within(audioSidebar).getByText('50%')).toBeInTheDocument();
    expect(within(audioSidebar).getByRole('switch', { name: 'Enhance audio' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(within(audioSidebar).getByRole('switch', { name: 'Trim silences' })).toHaveAttribute(
      'aria-checked',
      'false',
    );

    await user.click(within(audioSidebar).getByRole('switch', { name: 'Trim silences' }));
    expect(within(audioSidebar).getByRole('switch', { name: 'Trim silences' })).toHaveAttribute(
      'aria-checked',
      'true',
    );

    await user.click(within(audioSidebar).getByRole('button', { name: 'Reset audio' }));
    expect(within(audioSidebar).getByRole('switch', { name: 'Trim silences' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('opens the Captions right sidebar when any caption word on the timeline is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<EditorWorkspace />, { initialEntries: ['/editor'] });

    expect(
      screen.queryByRole('complementary', { name: 'Captions customization panel' }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Nissan' }));

    expect(
      await screen.findByRole('complementary', { name: 'Captions customization panel' }),
    ).toBeInTheDocument();
  });
});
