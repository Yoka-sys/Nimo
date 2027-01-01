# Kippy Security Specification (Phase 0 TDD)

## 1. Data Invariants
- Every `/users/{userId}` document belongs strictly to `userId == request.auth.uid` and contains PII (`email`), so reads and updates are limited to the owner or a verified admin.
- Users cannot self-assign or modify `isPlus`, `plusPlan`, or `plusExpiresAt` (only a verified admin approving a payment request can mutate subscription status).
- Every `/paymentRequests/{requestId}` document must be created with `status == 'pending'`, `reviewNote == ''`, `userId == request.auth.uid`, and exact plan pricing (`199` ETB for monthly, `1499` ETB for annual).
- Only a verified admin (`email_verified == true` and bootstrapped owner email or `/admins/{uid}`) may transition a payment request from `pending` to `approved` or `rejected`.
- All `createdAt` and `updatedAt` timestamps must equal `request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail)
1. Unauthenticated read of `/users/u1`
2. Cross-user read of `/users/otherUser` by authenticated user `u1`
3. User creating `/users/u1` with `isPlus: true`
4. User updating own `/users/u1` to change `isPlus: true` or `plusExpiresAt`
5. User injecting a ghost field `role: 'admin'` on `/users/u1`
6. Spoofed admin email with `email_verified: false` reading `/paymentRequests`
7. User creating `/paymentRequests/r1` with `status: 'approved'`
8. User creating `/paymentRequests/r1` with `amountEtb: 1` for monthly plan
9. User updating own `/paymentRequests/r1` to set `status: 'approved'`
10. User listing all `/paymentRequests` without filtering `userId == request.auth.uid`
11. User injecting a 2KB string into `username` or `referenceId`
12. User modifying immutable `uid` or `createdAt` or deleting a payment request
