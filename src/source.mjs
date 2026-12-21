// The website is built from this reviewed snapshot. No app checkout is needed to build it.
export const android = {
  version: '1.1.0+4',
  commit: 'd2fe01b5a909680f68fff04aa92a213686e6e011',
  // Android screens and localized text can be checked independently of the formal models.
  uiCommit: 'bf50e59665b141b6b5505e839ce32e26f6bb513d',
  // The launcher icon and Android unlock flow have a separate review baseline.
  logoCommit: '500b3c0b32a54c97cdbc9d810c725fe4faf59f43',
  // The consent revision covers the updated Autofill disclosure. The terms text is unchanged.
  legalCommit: '1634b2e54583617f8d35a21fc9386f908952746d',
  legalVersion: '2026-12-21',
  webNotice: '2026-12-21',
  reviewed: '2026-12-18',
  lean: '4.15.0'
};

// Public index of theorem names in declaration order, including helpers and examples.
export const models = {
  Lockout: [
    'lockoutFor_def', 'double_succ',
    'double_le_max', 'le_double',
    'double_le_succ', 'free_tries',
    'waits_after_free_tries', 'wait_at_most_an_hour',
    'wait_never_shrinks', 'wait_monotone',
    'wait_table', 'every_try_counts',
    'try_saves_wait', 'clock_back_restarts_wait',
    'success_clears'
  ],
  BackgroundLock: [
    'limit_def', 'limit_positive',
    'limit_bounded', 'off_still_locks',
    'off_short_trip_stays_open', 'stays_locked'
  ],
  Rekey: [
    'reseal_opens_with_new', 'reseal_old_key_fails',
    'reseal_keeps_plain', 'reseal_keeps_empty',
    'reseal_keeps_others', 'Each.keeps',
    'step_keeps_inv', 'reach_keeps_inv',
    'recover_new_finishes', 'recover_old_prepared',
    'recover_old_replacing', 'recover_no_record',
    'every_stop_is_recoverable'
  ],
  SyncDecision: [
    'merge_keeps_delete', 'merge_deleted_stays',
    'merge_absent', 'risk_iff_load_differs',
    'resurrect_is_risk', 'old_risk_le',
    'old_risk_misses_only_restores', 'merge_twice',
    'risk_not_absent', 'preview_covers_restored',
    'mem_preview_iff', 'preview_empty_iff',
    'mergeV_keeps_deletes', 'mergeV_twice',
    'replace_needs_consent', 'changed_input_invalidates_consent',
    'no_consent_no_replace', 'valid_consent_commits',
    'no_risk_commits', 'cancel_preserves_vault',
    'refused_replace_preserves', 'skip_keeps_vault',
    'replaced_matches_preview', 'covers01',
    'sync01_merge', 'old_rule_misses_restore',
    'sync01_preview', 'sync01_needs_yes',
    'sync01_yes_loads'
  ]
};

export const theoremCount = Object.values(models).flat().length;
