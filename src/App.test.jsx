import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';
import App from './App';

expect.extend(matchers);

afterEach(() => {
    cleanup();
    window.history.replaceState({}, '', '/');
});

test('shows the current Walmart role and links to its experience details', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Tesfamichael Adugna' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Walmart Global Tech' })).toBeInTheDocument();
    expect(screen.getByText('Mar 2025 – Present')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'View experience' }));

    expect(await screen.findByRole('heading', { name: 'Recent Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Senior Software Engineer' })).toBeInTheDocument();
    expect(screen.getByText(/distributed rate-limiting services with Go and Redis/i)).toBeInTheDocument();
    expect(screen.getByText('Jan 2023 – Feb 2025')).toBeInTheDocument();
});
