/* eslint-disable no-undef */
import { render, screen } from '@testing-library/react';
import FormButton from '../components/TestButton';

test('a button takes the color it is given', () => {
    render(<FormButton buttonColor='#df0000' title='Red Button' />);

    expect(screen.getByRole('button', { name: 'Red Button' }).style.color).toBe('rgb(223, 0, 0)');
});

test('a named color works too', () => {
    render(<FormButton buttonColor='blue' title='Blue Button' />);

    expect(screen.getByRole('button', { name: 'Blue Button' }).style.color).toBe('blue');
});

test('without a color the button uses the dashboard green', () => {
    render(<FormButton title='Default Button' />);

    expect(screen.getByRole('button', { name: 'Default Button' }).style.color).toBe('rgb(19, 88, 70)');
});
