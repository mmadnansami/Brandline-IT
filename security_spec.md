# Brandline IT — Firestore Security Specification

## 1. Data Invariants
1. All public inquiries (`/inquiries/{inquiryId}`) may be created by visitors only with valid contact fields, `status == 'New'`, `internalNotes == ''`, and server timestamps (`createdAt == request.time`, `updatedAt == request.time`).
2. Public visitors can never read, list, update, or delete `/inquiries` (PII isolation).
3. Public visitors can only read/list `published == true` documents for `projects`, `case_studies`, `pricing_packages`, `testimonials`, `faqs`, `blog_posts`, and `services`.
4. Only verified administrators (`isAdmin()` requiring `request.auth.token.email_verified == true` and either the bootstrapped owner email or membership in `/admins/{uid}`) may mutate CMS collections, read unpublished drafts, or manage inquiries.
5. Every document ID must pass `isValidId()` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string and list must satisfy strict bounds.
6. Every `create` validates `keys().hasAll(...) && keys().hasOnly(...)`; every `update` validates `isValidEntity(incoming())`, immutable `createdAt`, and server `updatedAt == request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated inquiry read**: `get /inquiries/inq-1` with no auth -> DENIED.
2. **Unauthenticated inquiry list**: `list /inquiries` with no auth -> DENIED.
3. **Spoofed inquiry initial status**: `create /inquiries/inq-2` with `status: 'Closed'` -> DENIED.
4. **Spoofed inquiry internalNotes**: `create /inquiries/inq-3` with `internalNotes: 'injected'` -> DENIED.
5. **Shadow field on inquiry create**: `create /inquiries/inq-4` with extra field `isAdmin: true` -> DENIED.
6. **Client-forged inquiry timestamp**: `create /inquiries/inq-5` with client-provided `createdAt` not matching `request.time` -> DENIED.
7. **Unverified email admin spoof**: `write /services/svc-1` with `email: 'muttakiadnansami@gmail.com'` and `email_verified: false` -> DENIED.
8. **Unpublished project scrape**: `list /projects` without `where('published', '==', true)` as non-admin -> DENIED.
9. **Path ID poisoning**: `create /inquiries/invalid..id/..` or >128 char ID -> DENIED.
10. **Non-admin CMS write**: `create /blog_posts/post-1` as regular signed-in non-admin user -> DENIED.
11. **Self-escalation to admin**: `create /admins/attackerUid` as non-admin signed-in user -> DENIED.
12. **Unbounded array / oversized string DoW**: `create /projects/p-1` by non-admin or with >16 deliverables / >5000 char description -> DENIED.
