/* eslint-disable no-undef */
import reducer, { fetchBookings, postBooking, putBooking, deleteBooking, updateCurrentBooking } from '../redux/slices/bookings';

// The shared builder in logic/apiManagement keeps every slice in step with the API; the bookings slice stands in for all.
const booking = (id, extra = {}) => ({ _id: id, client_id: 1, room_id: 1, status: 'checking_in', ...extra });
const loaded = (items) => reducer(undefined, { type: fetchBookings.fulfilled.type, payload: items });

test('a fetch marks the list as loading, then stores what the API sent', () => {
    const loading = reducer(undefined, { type: fetchBookings.pending.type });
    expect(loading.fetchStatus).toBe('pending');

    const done = reducer(loading, { type: fetchBookings.fulfilled.type, payload: [booking('1'), booking('2')] });
    expect(done.fetchStatus).toBe('fulfilled');
    expect(done.items.map((item) => item._id)).toEqual(['1', '2']);
    expect(done.fetchError).toBeNull();
});

test('a failed fetch keeps the error to show it', () => {
    const failed = reducer(undefined, { type: fetchBookings.rejected.type, error: { message: 'Network Error' } });

    expect(failed.fetchStatus).toBe('rejected');
    expect(failed.fetchError).toEqual({ message: 'Network Error' });
});

test('a created booking is added to the list', () => {
    const state = reducer(loaded([booking('1')]), { type: postBooking.fulfilled.type, payload: booking('2') });

    expect(state.postStatus).toBe('fulfilled');
    expect(state.items.map((item) => item._id)).toEqual(['1', '2']);
});

test('an edited booking replaces the old one in place', () => {
    const state = reducer(loaded([booking('1'), booking('2')]), {
        type: putBooking.fulfilled.type,
        payload: booking('2', { status: 'in_progress' }),
    });

    expect(state.putStatus).toBe('fulfilled');
    expect(state.items).toEqual([booking('1'), booking('2', { status: 'in_progress' })]);
});

test('an edit for a booking that is not in the list changes nothing', () => {
    const before = loaded([booking('1')]);
    const state = reducer(before, { type: putBooking.fulfilled.type, payload: booking('9') });

    expect(state.items).toEqual(before.items);
});

test('a deleted booking leaves the list', () => {
    const state = reducer(loaded([booking('1'), booking('2')]), { type: deleteBooking.fulfilled.type, payload: booking('1') });

    expect(state.deleteStatus).toBe('fulfilled');
    expect(state.items.map((item) => item._id)).toEqual(['2']);
});

test('the booking being viewed can be set directly', () => {
    const state = reducer(undefined, updateCurrentBooking(booking('7')));

    expect(state.currentItem).toEqual(booking('7'));
});
