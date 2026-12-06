import { findTempleFlashTarget } from "./templeFlashTargets.js";

export const EVENOTA_MAGIC = new Uint8Array([
  0x45, 0x56, 0x45, 0x4e, 0x4f, 0x54, 0x41, 0x00,
]);
export const EXPECTED_COMPONENTS = [
  "firmware/codec.bin",
  "firmware/ble_em9305.bin",
  "firmware/touch.bin",
  "firmware/box.bin",
  "ota/s200_bootloader.bin",
  "ota/s200_firmware_ota.bin",
];
export const EXPECTED_COMPONENT_TYPES = [4, 5, 3, 6, 1, 0];
export const EVENOTA_TOC_TRAILER = new Uint8Array([
  0x65, 0x76, 0x65, 0x6e, 0x6f, 0x74, 0x61, 0x00,
  0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
]);
export const APOLLO_BOOTLOADER_BASE = 0x00410000;
export const APOLLO_APPLICATION_BASE = 0x00438000;
export const APOLLO_UPDATE_FLAG_ADDRESS = 0x007fe000;
export const G2_FIRMWARE_REVOCATIONS = Object.freeze([]);

export function findG2FirmwareRevocation(fileSha256) {
  const digest = String(fileSha256 ?? "").toLowerCase();
  return (
    G2_FIRMWARE_REVOCATIONS.find(
      (revocation) => revocation.sha256 === digest,
    ) ?? null
  );
}
export const POGO_TRANSFER_RESEARCH = Object.freeze({
  asOf: "2026-07-30",
  directTempleHost: Object.freeze({
    status: "offline-validated",
    offlineTestsPassed: 8,
    component: "Apollo main only",
    startAndHeaderReplayAllowed: false,
    dataRetryOnly: false,
    dataRetryReasons: Object.freeze([
      "no DATA replay; exact cleanup, bilateral reset/liveness, then a fresh whole-component START",
    ]),
    deferredBatchSettleMs: 1000,
    maximumDataRetries: 0,
    retryBackoffMs: Object.freeze([]),
    maximumWholeComponentRestarts: 2,
    maximumHostTimeoutWholeComponentRestarts: 3,
    persistentDataRejectionWindowRecords: 64,
    stabilityReadQueries: 1,
    preStartSettleMs: 250,
    postflightVersionRequired: true,
  }),
  caseUsbBridge: Object.freeze({
    status: "official-firmware-only",
    attempts: 40,
    completeWiredTransfers: 7,
    attemptedBridgeSha256: Object.freeze([
      "6780d7ba8bf9a6539719dda4111c4fbaab706c74c16cda1e41751616f69109b4",
      "82ad4f81ab3ad1ab4a27185e845811722417a19f546075e1f8d488a2ab3ee264",
      "9945e4cd3b2ba1edb2328b5ddf6d3580443d566d333aef8e4d061f2981febecd",
      "8370f0a7600a986b1b0e95b8e4798a32b03060b9e0e462bb6e4931bae2ea6833",
      "9138198c7d031f9a98a5d20c0df55293fdd3b37489c7fddeb4d94c7eed07018f",
      "08a08f45ac125a1dba6469234e56cacd32147d9e79203327987276d2fb182b02",
      "08a08f45ac125a1dba6469234e56cacd32147d9e79203327987276d2fb182b02",
      "08a08f45ac125a1dba6469234e56cacd32147d9e79203327987276d2fb182b02",
      "08a08f45ac125a1dba6469234e56cacd32147d9e79203327987276d2fb182b02",
      "050c8116a1e074ec1763989174cbc109c4ffe57996de9ba0b9ecf4ced8cb5a5a",
      "db61f28dd3fa100d85b1a0bd5653d71582c9292b6bfd362545b42b08cbd59149",
      "a5c289f64b4db41abfde57f6ef32638f001ee67ad8134a778fe7314f008a649c",
      "9ab41ffe1b906869b264c9ba3aa739f3bda0ee8bf0051cf67679c204dd86ac2c",
      "dcf27971baa964902724fc9aa2f9d0369be6874a5a84231791622bb40bf486a6",
      "eba56380f04bf00ad9d87dffbc40c3292ec5b3cee458d3607c8cffd0dcbe335b",
    ]),
    validationBoundary:
      "The hosted Easy Update recovered short host-response boundaries without replaying DATA. Official-firmware testing established a conservative 6 KiB Case boundary, bounded fresh-component attempts, exact cleanup, YHM restoration, Case application return, and final bilateral reset/liveness checks.",
    officialRestore: Object.freeze({
      packageSha256:
        "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
      mainSha256:
        "36c5b0e499a68ac2493a497bdab9740fd3e7027730c26a9094eca47268a27863",
      right: Object.freeze({
        acceptedBytes: 3523396,
        recordsSent: 3524,
        retries: 0,
        postflightVersion: "2.2.6.10",
        caseRestoreVerified: true,
      }),
      left: Object.freeze({
        outcome: "success",
        transport: "fresh local Bluetooth recovery",
        fullPackageComponents: 6,
        blockAcks: 1053,
        componentEndVerifications: 6,
        componentEndStatus: 8,
        blockResends: 0,
        mainBytes: 3523396,
        mainBlocks: 861,
        elapsedSeconds: 468,
        postResetVersion: "2.2.6.10",
        postResetHardware: 5,
        finalBilateralResetVerified: true,
        priorWiredAcceptedBytesBeforeFailure: 85000,
        firstObservedDifferenceOffset: 41642,
      }),
    }),
    maximumPacingExplicitRejection: Object.freeze({
      observedAt: "2026-07-30",
      route: "right",
      profile: "observed-33",
      imageSha256:
        "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
      rejectedRecord: 494,
      acceptedBytes: 493000,
      declaredBytes: 3542584,
      templeUartErrors: 0,
      hostTransportErrors: 0,
      perRecordSettleMs: 1000,
      deferredBoundarySettleMs: 8000,
      retainedCaseRestoreVerified: true,
      finalBilateralLivenessVerified: true,
      conclusion:
        "Maximum reviewed record and true 6-KiB boundary pacing still produced a clean explicit DATA status-1 rejection at a new non-clustered offset. Do not increase Case-USB pacing again; after verified cleanup use the exact pinned fresh-BLE six-component fallback.",
    }),
    dataContactFinding:
      "GLS_L/GLS_R presence and charging voltage do not prove a live pogo data path. Repeated read-only probes consume the short app-mode route: hardware lost START after a 10-query gate but acknowledged the identical START after one fresh checksum-valid version query, so use that single query immediately before OTA.",
    interruptedStartRecovery: Object.freeze({
      classification: "wired_start_no_frame_zero_byte_boundary",
      signature:
        "A fresh route returns a checksum-valid version, then 0x52 START returns no frame while retained declared and accepted sizes remain zero.",
      startOrHeaderReplayAllowed: false,
      wiredRetryPolicy: "stop",
      fallback:
        "After verified Case/YHM cleanup and bilateral DEB0, use a fresh BLE full-package session if the temple advertises; finish with bilateral DEB0 and read-only liveness.",
      provenLeftResult:
        "Six pinned official components, 1,053 status-zero block ACKs, six END status-8 (UPDATING) verifications, zero resends, then bilateral 2.2.6.10/hardware-5 liveness.",
    }),
    bestPartialTransfer: Object.freeze({
      route: "right",
      preflightFirmware: "2.2.6.10",
      preflightHardware: 5,
      acceptedBytes: 97000,
      declaredBytes: 3539474,
      expectedSequence: 97,
      templeTxCount: 100,
      templeRxCount: 10,
      templeUartErrors: 0,
      baselineMask: "0x3ff",
      selectedMask: "0x3ff",
      restoredMask: "0x000",
      caseRestoreVerified: false,
    }),
    failClosedAttempt: Object.freeze({
      route: "right",
      preflightFirmware: "2.2.6.10",
      preflightHardware: 5,
      acceptedBytes: 0,
      hostChunkOffset: 5,
      hostRxTimeouts: 1,
      status: 16,
      progress: 3,
      baselineMask: "0x3ff",
      selectedMask: "0x3ff",
      restoredMask: "0x3ff",
      writeMask: "0x3ef",
      baseline: "810004aeae03812022ff",
      restored: "810004aeae03812022ff",
      retainedProof: "47465250dec0dec0",
      templeTxCount: 1,
      templeRxCount: 0,
      templeUartErrors: 0,
      caseApplicationVersion: "1.2.57",
      caseRestoreVerified: false,
    }),
    successfulTransfers: Object.freeze({
      right: Object.freeze({
        route: "right",
        imageSha256:
          "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
        mainPayloadSha256:
          "36c5b0e499a68ac2493a497bdab9740fd3e7027730c26a9094eca47268a27863",
        payloadBytes: 3523396,
        recordsSent: 3524,
        dataRetries: 0,
        finishAckReceived: true,
        preflightFirmware: "2.2.6.10",
        postflightFirmware: "2.2.6.10",
        hardware: 5,
        acceptedBytes: 3523396,
        expectedSequence: 3524,
        templeTxCount: 3545,
        templeRxCount: 10,
        templeUartErrors: 0,
        baselineMask: "0x3ff",
        selectedMask: "0x3ff",
        restoredMask: "0x3ff",
        baseline: "811004aeaf03812022ff",
        caseRestoreVerified: true,
        caseApplicationVersion: "1.2.57",
      }),
      left: Object.freeze({
        route: "left",
        imageSha256:
          "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
        mainPayloadSha256:
          "36c5b0e499a68ac2493a497bdab9740fd3e7027730c26a9094eca47268a27863",
        payloadBytes: 3523396,
        recordsSent: 3524,
        dataRetries: 0,
        finishAckReceived: true,
        preflightFirmware: "2.2.6.10",
        postflightFirmware: "2.2.6.10",
        hardware: 5,
        acceptedBytes: 3523396,
        expectedSequence: 3524,
        templeTxCount: 3545,
        templeRxCount: 10,
        templeUartErrors: 0,
        baselineMask: "0x3ff",
        selectedMask: "0x3ff",
        restoredMask: "0x3ff",
        baseline: "810004aeae03812022ff",
        caseRestoreVerified: true,
        caseApplicationVersion: "1.2.57",
      }),
    }),
    leftFailClosed: Object.freeze({
      route: "left",
      status: 3,
      reason: "YHM baseline is not an allowlisted seated-idle state",
      transmittedFirmwareBytes: 0,
    }),
    leftPartialTransfer: Object.freeze({
      route: "left",
      preflightFirmware: "2.2.6.10",
      preflightHardware: 5,
      acceptedBytes: 2733000,
      declaredBytes: 3539474,
      expectedSequence: 2733,
      rejectedCommand: "0x54",
      rejectedStatus: 1,
      templeTxCount: 2737,
      templeRxCount: 10,
      templeUartErrors: 0,
      baselineMask: "0x3ff",
      selectedMask: "0x3ff",
      restoredMask: "0x3ff",
      baseline: "811104afaf03812022ff",
      caseRestoreVerified: true,
      caseApplicationVersion: "1.2.57",
    }),
    persistentDataRejectionBoundary: Object.freeze({
      route: "right",
      sourceFirmware: "2.0.7.16",
      targetFirmware: "2.2.6.10",
      targetBytes: 3539474,
      rejectedCommand: "0x54",
      rejectedStatus: 1,
      firstRejectedRecord: 2184,
      firstAcceptedBytes: 2183000,
      secondRejectedRecord: 2219,
      secondAcceptedBytes: 2218000,
      recordDistance: 35,
      conservativePacingMultiplier: 2,
      cleanupVerifiedAfterEachFailure: true,
      finalBilateralLivenessVerified: true,
      observedThirdAttemptRejectedRecord: 34,
      observedThirdAttemptAcceptedBytes: 33000,
      finishAcknowledged: false,
      policy:
        "After one fresh conservative whole-component restart, stop when the same route and target explicitly reject DATA command 0x54/status 1 within 64 records of the prior rejection.",
    }),
    cachedResponseHeaderTruncation: Object.freeze({
      observedAt: "2026-07-27",
      route: "right",
      sourceFirmware: "2.2.6.10",
      targetFirmware: "2.2.6.10",
      acceptedBytesByAttempt: Object.freeze([
        2467000,
        1350000,
        1648000,
      ]),
      status: 16,
      progress: 3,
      finalHeaderSuffixBytes: 3,
      expectedHeaderSuffixBytes: 7,
      finishAcknowledged: false,
      exactCleanupVerifiedAfterEveryAttempt: true,
      finalBilateralLivenessVerified: true,
      policy:
        "After a partial cached G2RX header, passively scan a bounded 256-byte/extended-deadline window for another cached Case retransmission. Never replay the temple request; preserve the existing immutable cleanup and reset path if no complete frame arrives.",
    }),
    cachedResponsePayloadTruncation: Object.freeze({
      observedAt: "2026-07-27",
      webFlasherBuild: "6454760",
      route: "right",
      sourceFirmware: "2.2.6.10",
      targetFirmware: "2.2.6.10",
      targetBytes: 3539474,
      attempts: Object.freeze([
        Object.freeze({
          outcome: "host-timeout",
          acceptedBytes: 1350000,
          retainedStatus: 16,
        }),
        Object.freeze({
          outcome: "explicit-rejection",
          rejectedRecord: 1512,
          acceptedBytes: 1511000,
          command: "0x54",
          status: 1,
        }),
        Object.freeze({
          outcome: "host-timeout",
          acceptedBytes: 1052000,
          retainedStatus: 16,
        }),
      ]),
      finalPayloadBytes: 7,
      expectedPayloadBytes: 11,
      exactCleanupVerifiedAfterEveryAttempt: true,
      intermediateBilateralLivenessVerified: true,
      finalBilateralLivenessVerified: true,
      finishAcknowledged: false,
      policy:
        "Scan and checksum the complete variable-length G2RX frame so both incomplete headers and incomplete payload/checksum candidates can be replaced by a later cached retransmission without any temple replay. If the bounded passive scan still ends at exact retained status 16, allow one final reset-gated, triple-paced full-component restart and preserve the existing clustered explicit-rejection stop.",
    }),
    observed33YhmProfile: Object.freeze({
      observedAt: "2026-07-27",
      webFlasherBuild: "2825fce",
      caseFirmware: "1.2.57",
      rightChargingPercent: 99,
      leftChargingPercent: 99,
      baselines: Object.freeze([
        "811004aeaf03812033ff",
        "810104afae03812033ff",
        "810004aeae03812033ff",
        // Remote support 2026-07-28, case 00240024514250032037384b: both
        // temples idled in this register-8 0x33 counterpart of reviewed
        // entry 2 through every settle attempt, each stop carrying
        // byte-for-byte retained-SRAM zero-write/zero-transmission proof.
        "811104afaf03812033ff",
      ]),
      fourthBaselineObservedAt: "2026-07-28",
      fourthBaselineCaseSerial: "00240024514250032037384b",
      differsFromReviewed22ProfileOnlyAtRegister: 8,
      zeroWriteProofs: 6,
      bilateralResetAttempts: 2,
      templeBytesTransmitted: 0,
      firmwareBytesAccepted: 0,
      readOnlyBridgeSha256:
        "3ca8ed1d8d37b2edef62dcb6915b5ec4b1d439160da0a89e93aa74901d760ef6",
      writerBridgeSha256:
        "b341adc44630ffe87b572523ace82b2581785892fff6d7de4e3cf1b0c87861d2",
      offlineValidationPassed: true,
      hardwareValidation:
        "three-baseline bridges ran clean on hardware 2026-07-27/28; the four-baseline pins await their first hardware run",
      policy:
        "Select the exact observed-33 profile only from immutable retained zero-write/zero-transmission proof. Use separately SHA-256-pinned read-only and writer bridges whose only four byte changes are the four observed baseline-table register-8 values 0x22 to 0x33; retain fail-closed behavior for every unobserved baseline.",
    }),
    observed45YhmProfile: Object.freeze({
      observedAt: "2026-07-28",
      transport: "remote-support relay",
      caseFirmware: "1.2.57",
      caseSerialNumber: "001d00115845501820373941",
      rightChargingPercent: 100,
      leftChargingPercent: 99,
      baselines: Object.freeze([
        "810004aeae03812045ff",
        "811104afaf03812045ff",
        "810104afae03812045ff",
      ]),
      differsFromReviewed22ProfileOnlyAtRegister: 8,
      zeroWriteProofs: 6,
      templeBytesTransmitted: 0,
      firmwareBytesAccepted: 0,
      offlineValidationPassed: true,
      hardwareValidation: "pending first observed-45 profile run",
      policy:
        "Register 8 is a per-Case persistent identity byte, so profiles verify the protocol rather than enumerated devices or values: any register-8 variant proven by immutable retained zero-write/zero-transmission evidence whose other nine baseline bytes exactly match a patchable reviewed seated-idle entry derives its own bridges from the reviewed pinned build by patching only the four baseline-table register-8 offsets. Structural deviations - the never-patched 0x8d entry, a non-ff terminator, any other byte change - remain fail-closed, and no profile is ever selected from a Case or Smart Glasses serial number.",
    }),
    browserDifferenceTest: Object.freeze({
      mode: "official-firmware component comparison",
      imageSha256:
        "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
      mainPayloadSha256:
        "36c5b0e499a68ac2493a497bdab9740fd3e7027730c26a9094eca47268a27863",
      identicalComponentsSkipped: 5,
      changedComponentsTransferred: 1,
      differingBytePositions: 16117,
      right: Object.freeze({
        outcome: "success",
        recordsSent: 3540,
        acceptedBytes: 3539474,
        finishAckReceived: true,
        postflightFirmware: "2.2.6.10",
        postflightHardware: 5,
        caseApplicationVersion: "1.2.57",
      }),
      left: Object.freeze({
        outcome: "failed_or_uncertain",
        acceptedBytes: 2799000,
        rejectedRecord: 2800,
        explicitRejectionRetryDelayMs: 6500,
        exactRecordRetries: 1,
        retryOutcome: "no complete temple response",
        finishAckReceived: false,
        installedProvenance: "previously verified official Stock",
      }),
      freshLeftSetupRetries: Object.freeze({
        attempts: 2,
        status: 3,
        firmwareBytesTransmitted: 0,
        secondAttemptSettleMs: 90000,
      }),
      finalReset: Object.freeze({
        command: "DEB0",
        caseApplicationVersion: "1.2.57",
        leftPresent: true,
        rightPresent: true,
        bothApplicationsVerified: true,
      }),
      repeatLeftSetupGuard: Object.freeze({
        observedAt: "2026-07-26",
        outcome: "failed_or_uncertain",
        routePhaseSetupAttempts: 4,
        status: 3,
        otaMutationAttempted: false,
        firmwareBytesAccepted: 0,
        finishAckReceived: false,
        retainedRouteRestorationProofComplete: false,
        caseApplicationVersion: "1.2.57",
        finalStandaloneReset: Object.freeze({
          command: "DEB0",
          leftPresent: true,
          rightPresent: true,
          bothApplicationsVerified: true,
        }),
      }),
      defaultBilateralStockTest: Object.freeze({
        observedAt: "2026-07-26",
        defaults: Object.freeze({
          target: "latest official Stock",
          route: "both",
          transferMode: "complete",
        }),
        targetImageSha256:
          "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
        targetMainSha256:
          "36c5b0e499a68ac2493a497bdab9740fd3e7027730c26a9094eca47268a27863",
        right: Object.freeze({
          outcome: "failed_or_uncertain",
          acceptedBytes: 338000,
          acceptedRecords: 338,
          rejectedRecord: 339,
          exactRecordRetries: 1,
          retryOutcome: "no complete temple response",
          finishAckReceived: false,
          caseRestoreVerified: true,
          installedProvenance: "failed_or_uncertain",
        }),
        left: Object.freeze({
          transferAttempted: false,
          installedProvenance: "previously verified official Stock",
        }),
        finalReset: Object.freeze({
          command: "DEB0",
          caseApplicationVersion: "1.2.57",
          leftPresent: true,
          rightPresent: true,
          bothApplicationsVerified: true,
        }),
      }),
      codeDefectFoundAndFixed:
        "The browser writer referenced TempleRejectedError without importing it. The import and explicit-rejection classifier regression test were added before the successful right run.",
    }),
    currentSourceReviewGate:
      "v7-complete-target-main-live-compatible-pair-and-complete-cached-frame-recovery",
    declaredBytes: 2952,
    declaredSha256:
      "eba56380f04bf00ad9d87dffbc40c3292ec5b3cee458d3607c8cffd0dcbe335b",
    observedBytes: 2952,
    observedSha256:
      "eba56380f04bf00ad9d87dffbc40c3292ec5b3cee458d3607c8cffd0dcbe335b",
    hardwareAttemptsWithCurrentSource: 6,
    successfulHardwareAttemptsWithCurrentSource: 2,
    postRestoreReset: Object.freeze({
      status: "hardware-validated-revived-left-temple",
      caseApplicationVersion: "1.2.57",
      command: "DEB0",
      implementationEvidence:
        "Case 1.2.57 confirmed the traced DEB0 command; a separately reopened console then reported both contacts before checksum-valid read-only version queries succeeded on both routes.",
      postResetConsoleBehavior:
        "The reset-confirmation session returned no later A3 telemetry. Closing it, waiting for the temple links, and opening a new normal-console session restored fresh A0/A3 observation.",
      before: Object.freeze({
        leftPresent: false,
        rightPresent: true,
        leftApplicationReply: false,
      }),
      after: Object.freeze({
        leftPresent: true,
        rightPresent: true,
        leftFirmware: "2.2.6.10",
        leftHardware: 5,
        rightFirmware: "2.2.6.10",
        rightHardware: 5,
        bothDisplaysWorking: true,
      }),
      firmwareBytesTransmitted: 0,
      requiredFinalRestorePhase: Object.freeze([
        "restore the selected YHM route byte-for-byte",
        "verify the Case application returns as 1.2.57",
        "issue the traced stock B0 dual-temple reset",
        "close the reset-confirmation serial session",
        "reopen the normal console and query fresh A0/A3 state",
        "wait for both selected contacts to return",
        "require checksum-valid version liveness from every restored route",
      ]),
      provenanceBoundary:
        "The version reply proves post-reset application liveness only; exact image identity remains bound to the pinned official package hash.",
    }),
  }),
  webWriterEnabled: true,
});
export const OFFICIAL_G2_SHA256 = Object.freeze({
  "2.5.0.14": "f6a55cd1826634830cf054897c9e8dbfa56705054db7e71bafaef1af608b652e",
  "2.4.1.4": "1706cf2fecf787a101a97e0abeb7646b55a5964cbcf1cb1c2015564d48bbe306",
  "2.4.0.24": "363198f8d543a5c1181d8a213e9077285cb865700a1885c8dc7c1b9324fd0e05",
  "2.3.2.14": "26b6067665a441b779c47f6b95427b8b4bb5f502aaf527466dadce628aeb00b2",
  "2.2.10.10": "927879057685a4147c6ba1fe33e5f3740d3cc48f87141a9039204d94516e65b8",
  "2.3.0.24": "187ccf2bcc5c17a212106e8a376745511e8289c4232b634a7ea94b9bf25a0979",
  "2.0.1.14": "d45005d5f75985339b234550b384899bb89fb37cfe4de4928abc9e882f0709e2",
  "2.0.3.20": "84866f11895c34d15838736a373a50f06765232e2561fedd8ba1b62ba509c09c",
  "2.0.5.12": "83e3cc196df2d7bd74f735f2ffbfd9f01c204da2cb73a1fb6fee5119f1125e21",
  "2.0.6.14": "f3c4c40aa122f61e859b82ee5eaa296ac8fa3a96e7b9905fd8d112ded732c5da",
  "2.0.7.16": "47bdd17b9227d56566280fad42248dbecfe4fc70017ad9c74c3d949e27116b5e",
  "2.0.8.20": "a5e74e6830f4d9f4b8d06e18f11fb7e8f57383e3204504c299c413ce44940c23",
  "2.0.9.20": "4b0055531530b3206f7e3acf103e30edeba6c35ed746aba09e52083efb6a2592",
  "2.1.1.8": "1aa72ae9bd4e291866193e80f3f950eb35450d87bd3eab1ed017cb5c3875b3fa",
  "2.1.1.12": "75ca2a401f813cf23f864106f4dedbc7e00c4c4b37cd50dcf17f7e9fe503c63e",
  "2.2.0.24": "b3b0e213f7eb9568c97603a011b4a0261f9a4dbf9f7c933ff16b25aeb7efe0a6",
  "2.2.4.34": "f9a93621a7141e0ae54ca6371cd2f1b4afbffa61f302ace096e0656ba25b1754",
  "2.2.6.10": "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
  "2.2.7.14": "0fced0aebcc6c88db6f76dba34f91b805d842a5fc297bfd7fa6d6a34ec83cecb",
  "2.2.8.4": "df7b8bd18727765eba73be5ab836e0ee4cfd17b5e680046003b8d608d2fbfda7",
  "2.2.9.22": "a03fbea9f68a9de6bc271daabb9f3a41c59053d1086622c76a4e990f829cc561",
});
export const FLASH_BASE = 0x08000000;
export const FLASH_SIZE = 0x80000;
export const BANK_SIZE = 0x40000;
export const OPTION_BASE = 0x1fff7800;
export const OPTION_SIZE = 128;
export const FLASH_PAGE_SIZE = 0x800;
export const DEVICE_DATA_OFFSETS = [0x3f000, 0x3f800];

function asBytes(input) {
  return input instanceof Uint8Array ? input : new Uint8Array(input);
}

export function equalBytes(left, right) {
  const a = asBytes(left);
  const b = asBytes(right);
  if (a.length !== b.length) return false;
  for (let index = 0; index < a.length; index += 1) {
    if (a[index] !== b[index]) return false;
  }
  return true;
}

export function readU32LE(data, offset) {
  const bytes = asBytes(data);
  return (
    bytes[offset] |
    (bytes[offset + 1] << 8) |
    (bytes[offset + 2] << 16) |
    (bytes[offset + 3] << 24)
  ) >>> 0;
}

export function readU32BE(data, offset) {
  const bytes = asBytes(data);
  return (
    (bytes[offset] << 24) |
    (bytes[offset + 1] << 16) |
    (bytes[offset + 2] << 8) |
    bytes[offset + 3]
  ) >>> 0;
}

export function writeU32LE(data, offset, value) {
  const bytes = asBytes(data);
  bytes[offset] = value & 0xff;
  bytes[offset + 1] = (value >>> 8) & 0xff;
  bytes[offset + 2] = (value >>> 16) & 0xff;
  bytes[offset + 3] = (value >>> 24) & 0xff;
}

export function hex(value, width = 8) {
  return `0x${(value >>> 0).toString(16).toUpperCase().padStart(width, "0")}`;
}

export function hexBytes(data, separator = " ") {
  return [...asBytes(data)]
    .map((value) => value.toString(16).toUpperCase().padStart(2, "0"))
    .join(separator);
}

export function crc32c(data) {
  let crc = 0;
  for (const value of asBytes(data)) {
    crc = (crc ^ (value << 24)) >>> 0;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = ((crc << 1) ^ (crc & 0x80000000 ? 0x1edc6f41 : 0)) >>> 0;
    }
  }
  return crc >>> 0;
}

export function crc32(data) {
  let crc = 0xffffffff;
  for (const value of asBytes(data)) {
    crc ^= value;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = ((crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)) >>> 0;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function describePogoOtaTransfer(payloadSize) {
  if (!Number.isSafeInteger(payloadSize) || payloadSize < 0) {
    throw new Error("Pogo OTA payload size must be a nonnegative integer.");
  }
  const dataRecordCount = Math.max(1, Math.ceil(payloadSize / 1000));
  const finalDataBytes =
    payloadSize === 0 ? 0 : payloadSize % 1000 || 1000;
  return {
    dataRecordCount,
    finalSequence: (dataRecordCount - 1) & 0xff,
    finalDataBytes,
    fullDeferredBatches: Math.floor(payloadSize / 6000),
    wireRequestBytes: 143 + payloadSize + dataRecordCount * 9,
  };
}

export function describePogoOtaComponent(typeId, payloadSize) {
  const transfer = describePogoOtaTransfer(payloadSize);
  if (typeId === 1) {
    return {
      ...transfer,
      disposition: "omit",
      safetyLabel: "OMIT FROM POGO",
      commitBoundary:
        "0x55 can report success before the later direct MRAM copy to 0x00410000.",
      acknowledgement:
        "Parser result only; it does not prove the Even bootloader MRAM copy succeeded.",
    };
  }
  if (typeId === 0) {
    return {
      ...transfer,
      disposition: "capture-gated-main",
      safetyLabel: "MAIN ONLY · BOTH CASE ROUTES VALIDATED",
      commitBoundary:
        "The complete image is staged in LittleFS before its CRC, update flag, and reset.",
      acknowledgement:
        "Parser acceptance only; post-reset liveness and version verification remain mandatory.",
      startAndHeaderReplayAllowed: false,
      dataRetryOnly: false,
      dataRetryReason:
        "no DATA replay; exact cleanup, bilateral reset/liveness, then a fresh whole-component START",
      deferredBatchSettleMs: 1000,
      maximumDataRetries: 0,
      retryBackoffMs: [],
      maximumWholeComponentRestarts: 2,
      persistentDataRejectionWindowRecords: 64,
      stabilityReadQueries: 1,
      preStartSettleMs: 250,
      postflightVersionRequired: true,
    };
  }
  return {
    ...transfer,
    disposition: "capture-gated-subordinate",
    safetyLabel: "COMPONENT INSTALLER · CAPTURE-GATED",
    commitBoundary:
      "Payload first lands in LittleFS, then passes to its component-specific installer.",
    acknowledgement:
      "Parser acceptance only; it does not prove a durable write or successful installation.",
  };
}

export function additiveBigEndianWordSum(data) {
  const bytes = asBytes(data);
  let total = 0;
  for (let offset = 0; offset < bytes.length; offset += 4) {
    let word = 0;
    for (let index = 0; index < 4; index += 1) {
      word = (word << 8) >>> 0;
      if (offset + index < bytes.length) word |= bytes[offset + index];
    }
    total = (total + word) >>> 0;
  }
  return total;
}

export async function sha256Hex(data) {
  const digest = await globalThis.crypto.subtle.digest("SHA-256", asBytes(data));
  return [...new Uint8Array(digest)]
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");
}

function hasMagic(data, magic) {
  const bytes = asBytes(data);
  return (
    bytes.length >= magic.length &&
    magic.every((value, index) => bytes[index] === value)
  );
}

function readCString(data, offset, maxLength = 80) {
  const bytes = asBytes(data);
  const endLimit = Math.min(bytes.length, offset + maxLength);
  let end = offset;
  while (end < endLimit && bytes[end] !== 0) end += 1;
  return new TextDecoder("utf-8", { fatal: true }).decode(
    bytes.subarray(offset, end),
  );
}

function ascii(data) {
  return new TextDecoder("latin1").decode(asBytes(data));
}

export function isPlausibleCaseImage(data) {
  const bytes = asBytes(data);
  if (bytes.length < 8 || bytes.length > DEVICE_DATA_OFFSETS[0]) return false;
  const stackPointer = readU32LE(bytes, 0);
  const resetHandler = readU32LE(bytes, 4);
  const resetAddress = resetHandler & ~1;
  return (
    (stackPointer & 0xff000000) === 0x20000000 &&
    (resetHandler & 1) === 1 &&
    resetAddress >= FLASH_BASE &&
    resetAddress < FLASH_BASE + bytes.length
  );
}

export function detectCaseVersion(data) {
  const match = ascii(asBytes(data).subarray(0, 0x10000)).match(
    /(?:^|[^0-9])((?:1|2)\.\d{1,3}\.\d{1,3})(?:[^0-9]|$)/,
  );
  return match?.[1] ?? "Unknown";
}

export function parseCaseComponent(payload) {
  const bytes = asBytes(payload);
  if (bytes.length < 0x28 || ascii(bytes.subarray(0, 4)) !== "EVEN") {
    throw new Error("The Charging-Case component is missing its EVEN wrapper.");
  }
  const imageSize = readU32BE(bytes, 8);
  const storedSum = readU32BE(bytes, 12);
  if (imageSize !== bytes.length - 0x20) {
    throw new Error(
      `The Charging-Case wrapper declares ${imageSize} bytes, but contains ${bytes.length - 0x20}.`,
    );
  }
  const rawImage = bytes.slice(0x20);
  const calculatedSum = additiveBigEndianWordSum(rawImage);
  if (storedSum !== calculatedSum) {
    throw new Error(
      `The Charging-Case checksum is ${hex(storedSum)}, expected ${hex(calculatedSum)}.`,
    );
  }
  if (!isPlausibleCaseImage(rawImage)) {
    throw new Error("The Charging-Case image has an invalid Cortex-M vector.");
  }
  return {
    rawImage,
    imageSize,
    checksum: storedSum,
    version: detectCaseVersion(rawImage),
  };
}

export function parseMainOTAPreamble(payload) {
  const bytes = asBytes(payload);
  if (bytes.length < 0x28) {
    throw new Error("The Apollo main-image preamble or vector is truncated.");
  }
  const sizeAndFlags = readU32LE(bytes, 0);
  const declaredTotalSize = sizeAndFlags & 0x00ffffff;
  const flags = sizeAndFlags >>> 24;
  if (declaredTotalSize !== bytes.length) {
    throw new Error(
      `The Apollo main image declares ${declaredTotalSize} bytes, but contains ${bytes.length}.`,
    );
  }
  if (flags !== 0x04) {
    throw new Error(`The Apollo main-image flags are ${hex(flags, 2)}, expected 0x04.`);
  }
  for (const offset of [0x08, 0x0c, 0x18, 0x1c]) {
    if (readU32LE(bytes, offset) !== 0) {
      throw new Error(`The Apollo main-image reserved word at ${hex(offset, 2)} is not zero.`);
    }
  }
  const storedCrc32 = readU32LE(bytes, 4);
  const calculatedCrc32 = crc32(bytes.subarray(8));
  if (storedCrc32 !== calculatedCrc32) {
    throw new Error(
      `The Apollo main image failed its inner CRC-32 check (${hex(storedCrc32)} stored, ${hex(calculatedCrc32)} calculated).`,
    );
  }
  const firmwareDataType = readU32LE(bytes, 0x10);
  if (firmwareDataType !== 0xcb) {
    throw new Error(
      `The Apollo main-image data type is ${hex(firmwareDataType)}, expected 0x000000CB.`,
    );
  }
  const runBase = readU32LE(bytes, 0x14);
  if (runBase !== APOLLO_APPLICATION_BASE) {
    throw new Error(
      `The Apollo main-image target is ${hex(runBase)}, expected ${hex(APOLLO_APPLICATION_BASE)}.`,
    );
  }
  const installedImageSize = bytes.length - 0x20;
  const installedImageEnd = runBase + installedImageSize;
  if (
    installedImageSize <= 0 ||
    installedImageEnd > APOLLO_UPDATE_FLAG_ADDRESS
  ) {
    throw new Error(
      `The Apollo main image ends at ${hex(installedImageEnd)}, beyond the update flag at ${hex(APOLLO_UPDATE_FLAG_ADDRESS)}.`,
    );
  }
  const initialStackPointer = readU32LE(bytes, 0x20);
  const resetHandler = readU32LE(bytes, 0x24);
  const resetAddress = resetHandler & ~1;
  if (
    (initialStackPointer & 0xff000000) !== 0x20000000 ||
    (resetHandler & 1) !== 1 ||
    resetAddress < runBase ||
    resetAddress >= installedImageEnd
  ) {
    throw new Error("The Apollo main image has an implausible Cortex-M vector.");
  }
  return {
    declaredTotalSize,
    flags,
    crcCheckEnabled: Boolean(sizeAndFlags & (1 << 26)),
    crc32: storedCrc32,
    firmwareDataType,
    runBase,
    installedImageSize,
    installedImageEnd,
    initialStackPointer,
    resetHandler,
  };
}

export function classifyG2Firmware(fileSha256) {
  const digest = fileSha256.toLowerCase();
  const official = Object.entries(OFFICIAL_G2_SHA256).find(
    ([, sha256]) => sha256 === digest,
  );
  if (official) {
    return {
      channel: "official",
      trust: "official-pinned",
      label: `Official G2 ${official[0]} · pinned SHA-256`,
      version: official[0],
      baseVersion: null,
      capabilities: [],
    };
  }
  return {
    channel: "local",
    trust: "unrecognized",
    label: "Structurally valid · publisher not recognized",
    version: null,
    baseVersion: null,
    capabilities: [],
  };
}

export function parseEvenOTA(input) {
  const bytes = asBytes(input);
  if (!hasMagic(bytes, EVENOTA_MAGIC)) {
    throw new Error("This file is not an EVENOTA firmware bundle.");
  }
  if (bytes.length < 0x40) throw new Error("The EVENOTA header is truncated.");
  const count = readU32LE(bytes, 8);
  if (count !== 5 && count !== 6) {
    throw new Error(`Expected 5 or 6 G2 components; this bundle contains ${count}.`);
  }
  const expectedNames =
    count === 6
      ? EXPECTED_COMPONENTS
      : EXPECTED_COMPONENTS.filter((name) => name !== "ota/s200_bootloader.bin");
  const expectedTypes =
    count === 6
      ? EXPECTED_COMPONENT_TYPES
      : EXPECTED_COMPONENT_TYPES.filter((typeId) => typeId !== 1);

  const components = [];
  const tocEnd = 0x40 + count * 16;
  const firstExpectedOffset = tocEnd + 16;
  if (
    firstExpectedOffset > bytes.length ||
    !equalBytes(bytes.subarray(tocEnd, firstExpectedOffset), EVENOTA_TOC_TRAILER)
  ) {
    throw new Error("The EVENOTA table trailer is missing or corrupt.");
  }
  let expectedOffset = firstExpectedOffset;

  for (let index = 0; index < count; index += 1) {
    const tocOffset = 0x40 + index * 16;
    const entryId = readU32LE(bytes, tocOffset);
    const componentOffset = readU32LE(bytes, tocOffset + 4);
    const storedSize = readU32LE(bytes, tocOffset + 8);
    const tocCrc = readU32LE(bytes, tocOffset + 12);

    if (
      componentOffset < tocEnd ||
      componentOffset + storedSize > bytes.length ||
      componentOffset + 128 > bytes.length
    ) {
      throw new Error(`Component ${index + 1} is outside the bundle.`);
    }
    if (componentOffset !== expectedOffset) {
      throw new Error(`Component ${index + 1} is not contiguous.`);
    }

    const payloadSize = readU32LE(bytes, componentOffset + 8);
    const echoedCrc = readU32LE(bytes, componentOffset + 12);
    const typeId = readU32LE(bytes, componentOffset + 0x24);
    const name = readCString(bytes, componentOffset + 48);
    if (storedSize !== payloadSize + 128) {
      throw new Error(`Component ${name || index + 1} has inconsistent sizing.`);
    }
    if (
      name !== expectedNames[index] ||
      typeId !== expectedTypes[index]
    ) {
      throw new Error(`Unexpected G2 component topology at entry ${index + 1}.`);
    }

    const payload = bytes.slice(
      componentOffset + 128,
      componentOffset + 128 + payloadSize,
    );
    const calculatedCrc = crc32c(payload);
    if (calculatedCrc !== tocCrc || calculatedCrc !== echoedCrc) {
      throw new Error(`${name} failed its CRC-32C integrity check.`);
    }
    let inner = null;
    if (typeId === 0) {
      inner = parseMainOTAPreamble(payload);
    } else if (typeId === 1) {
      const initialStackPointer = readU32LE(payload, 0);
      const resetHandler = readU32LE(payload, 4);
      const resetAddress = resetHandler & ~1;
      const bootloaderEnd = APOLLO_BOOTLOADER_BASE + payload.length;
      if (
        payload.length < 8 ||
        bootloaderEnd > APOLLO_APPLICATION_BASE ||
        (initialStackPointer & 0xff000000) !== 0x20000000 ||
        (resetHandler & 1) !== 1 ||
        resetAddress < APOLLO_BOOTLOADER_BASE ||
        resetAddress >= bootloaderEnd
      ) {
        throw new Error(
          "The Apollo bootloader exceeds its region or has an implausible Cortex-M vector.",
        );
      }
      inner = {
        runBase: APOLLO_BOOTLOADER_BASE,
        installedImageSize: payload.length,
        installedImageEnd: bootloaderEnd,
        initialStackPointer,
        resetHandler,
      };
    }
    components.push({
      index,
      entryId,
      typeId,
      name,
      offset: componentOffset,
      header: bytes.slice(componentOffset, componentOffset + 128),
      payloadSize,
      crc32c: calculatedCrc,
      payload,
      inner,
    });
    expectedOffset = componentOffset + storedSize;
  }

  if (expectedOffset !== bytes.length) {
    throw new Error("The EVENOTA component table does not close at end-of-file.");
  }
  const caseEntry = components.find((component) => component.typeId === 6);
  if (!caseEntry) {
    throw new Error("The EVENOTA bundle does not contain Charging-Case firmware.");
  }
  const chargingCase = parseCaseComponent(caseEntry.payload);
  const mainEntry = components.find((component) => component.typeId === 0);
  const versionMatch = ascii(bytes).match(/s200_v(\d+\.\d+\.\d+\.\d+)/);
  return {
    format: "EVENOTA",
    version: versionMatch?.[1] ?? "Unknown",
    components,
    chargingCase,
    mainFirmware: mainEntry?.inner ?? null,
  };
}

export async function parseFirmwareInput(input, fileName = "firmware.bin") {
  const bytes = asBytes(input);
  const fileSha256 = await sha256Hex(bytes);

  if (hasMagic(bytes, EVENOTA_MAGIC)) {
    const bundle = parseEvenOTA(bytes);
    const provenance = classifyG2Firmware(fileSha256);
    const componentImages = await Promise.all(
      bundle.components.map(async (component) => ({
        name: component.name,
        typeId: component.typeId,
        header: component.header,
        payload: component.payload,
        payloadSize: component.payloadSize,
        payloadSha256: await sha256Hex(component.payload),
        crc32c: component.crc32c,
      })),
    );
    const mainEntry = componentImages.find((component) => component.typeId === 0);
    const mainPayloadSha256 = mainEntry?.payloadSha256 ?? null;
    const firmwareRevocation = findG2FirmwareRevocation(fileSha256);
    const mainComponent = mainEntry
      ? {
          name: mainEntry.name,
          typeId: mainEntry.typeId,
          header: mainEntry.header,
          payload: mainEntry.payload,
          payloadSha256: mainPayloadSha256,
        }
      : null;
    // UI-level enablement only. The authoritative gate is
    // assertPinnedTempleFlashCandidate(), which re-hashes the payload against
    // the writer's own compiled-in pin table before any bytes are sent.
    const templeFlashTarget =
      !firmwareRevocation &&
      mainComponent?.name === "ota/s200_firmware_ota.bin" &&
      mainComponent?.typeId === 0
        ? findTempleFlashTarget(fileSha256)
        : null;
    const templeFlashEligible = Boolean(
      templeFlashTarget &&
      mainComponent?.payload.length === templeFlashTarget.mainBytes &&
      mainPayloadSha256 === templeFlashTarget.mainSha256 &&
      bundle.version === templeFlashTarget.version
    );
    return {
      kind: "bundle",
      fileName,
      fileSize: bytes.length,
      fileSha256,
      g2Version: bundle.version,
      caseVersion: bundle.chargingCase.version,
      caseImage: bundle.chargingCase.rawImage,
      mainFirmware: bundle.mainFirmware,
      mainComponent,
      provenance,
      firmwareRevocation,
      caseRecoveryEligible: provenance.channel !== "custom",
      templeFlashEligible,
      templeFlashTarget: templeFlashEligible ? templeFlashTarget : null,
      componentImages,
      components: componentImages.map(({ name, typeId, payloadSize, payloadSha256, crc32c: crc }) => ({
        name,
        typeId,
        payloadSize,
        payloadSha256,
        crc32c: hex(crc),
        pogoOta: describePogoOtaComponent(typeId, payloadSize),
      })),
    };
  }

  if (bytes.length >= 4 && ascii(bytes.subarray(0, 4)) === "EVEN") {
    const component = parseCaseComponent(bytes);
    return {
      kind: "case-component",
      fileName,
      fileSize: bytes.length,
      fileSha256,
      g2Version: null,
      caseVersion: component.version,
      caseImage: component.rawImage,
      mainFirmware: null,
      mainComponent: null,
      provenance: {
        channel: "local",
        trust: "local-case-component",
        label: "Locally supplied Case component",
        capabilities: [],
      },
      caseRecoveryEligible: true,
      templeFlashEligible: false,
      templeFlashTarget: null,
      components: [],
    };
  }

  if (isPlausibleCaseImage(bytes)) {
    return {
      kind: "raw-case",
      fileName,
      fileSize: bytes.length,
      fileSha256,
      g2Version: null,
      caseVersion: detectCaseVersion(bytes),
      caseImage: bytes.slice(),
      mainFirmware: null,
      mainComponent: null,
      provenance: {
        channel: "local",
        trust: "local-raw-case",
        label: "Locally supplied raw Case image",
        capabilities: [],
      },
      caseRecoveryEligible: true,
      templeFlashEligible: false,
      templeFlashTarget: null,
      components: [],
    };
  }

  throw new Error(
    "Unsupported firmware file. Choose a G2 EVENOTA bundle, firmware_box.bin component, or validated raw Case image.",
  );
}

export function decodeOptionBytes(input) {
  const bytes = asBytes(input);
  if (bytes.length !== OPTION_SIZE) {
    throw new Error(`Expected ${OPTION_SIZE} option bytes.`);
  }
  const userWord = readU32LE(bytes, 0);
  const complement = readU32LE(bytes, 4);
  if (((~userWord) >>> 0) !== complement) {
    throw new Error("The option-byte user word complement is invalid.");
  }
  const rdp = userWord & 0xff;
  const swapBank = Boolean((userWord >>> 20) & 1);
  const dualBank = Boolean((userWord >>> 22) & 1);
  return {
    raw: bytes.slice(),
    userWord,
    complement,
    rdp,
    swapBank,
    dualBank,
    activePhysicalBank: swapBank ? 1 : 2,
    inactivePhysicalBank: swapBank ? 2 : 1,
  };
}

export function toggledBankOptionBytes(input) {
  const decoded = decodeOptionBytes(input);
  if (decoded.rdp !== 0xaa || !decoded.dualBank) {
    throw new Error(
      "Refusing to switch banks: the Case is not in the verified level-0 dual-bank configuration.",
    );
  }
  const next = decoded.raw.slice();
  const nextUserWord = (decoded.userWord ^ (1 << 20)) >>> 0;
  writeU32LE(next, 0, nextUserWord);
  writeU32LE(next, 4, (~nextUserWord) >>> 0);
  return next;
}

export function parseConsoleReport(...chunks) {
  const text = chunks.filter(Boolean).join("\n").replace(/\0/g, "");
  const caseVersion =
    text.match(/\*{4,}\s*B200\s+(\d+\.\d+\.\d+)/)?.[1] ??
    text.match(/\bB200\s+(\d+\.\d+\.\d+),/)?.[1] ??
    null;
  const serialNumber =
    text.match(/\*{4,}\s*B200\s+\d+\.\d+\.\d+\s+([0-9A-Fa-f]{16,32})\*{4,}/)?.[1] ??
    null;
  const identifierCandidate =
    text.match(/(?:^|\n)((?:[0-9A-Fa-f]{2}\s+){7}[0-9A-Fa-f]{2})[ \t]*(?:\r?\n|$)/)?.[1]
      ?.trim()
      .toUpperCase() ?? null;
  const identifierCompact = identifierCandidate?.replaceAll(" ", "") ?? "";
  const identifier =
    /^(?:00){8}$|^(?:FF){8}$/.test(identifierCompact)
      ? null
      : identifierCandidate;
  const telemetryMatch = text.match(
    /B200\s+vol:(-?\d+)\s+pct:(-?\d+),\s*open:(\d+),\s*usb:(\d+),\s*cur:(-?\d+),\s*GLS_L:(\d+),\s*GLS_R:(\d+)\s+temp:(-?\d+)(?:,\s*chEn:(\d+),\s*aging:(\d+),\s*otaGls:(\d+))?/,
  );
  const telemetry = telemetryMatch
    ? {
        voltage: Number(telemetryMatch[1]),
        percent: Number(telemetryMatch[2]),
        open: telemetryMatch[3] === "1",
        usbPresent: telemetryMatch[4] === "1",
        current: Number(telemetryMatch[5]),
        leftPresent: telemetryMatch[6] === "1",
        rightPresent: telemetryMatch[7] === "1",
        temperature: Number(telemetryMatch[8]),
        chargingEnabled:
          telemetryMatch[9] == null ? null : telemetryMatch[9] === "1",
        aging: telemetryMatch[10] == null ? null : telemetryMatch[10] === "1",
        glassesOta:
          telemetryMatch[11] == null ? null : telemetryMatch[11] === "1",
      }
    : null;
  const templeCharging = {};
  const templeChargingPattern =
    /(?:^|\n)([LR])\s+charging:(\d+),\s*done:(\d+),\s*vol:(-?\d+)mv,\s*bat:(-?\d+),\s*cur:(-?\d+)/g;
  for (const match of text.matchAll(templeChargingPattern)) {
    templeCharging[match[1] === "L" ? "left" : "right"] = {
      charging: match[2] === "1",
      done: match[3] === "1",
      voltageMv: Number(match[4]),
      batteryPercent: Number(match[5]),
      currentRaw: Number(match[6]),
      source: "charging-case console",
    };
  }
  const scalarState = text.match(/(?:^|\n)(?:state[:=]\s*)?(-?\d+)(?:\r?\n|$)/i)?.[1] ?? null;
  return {
    text,
    caseVersion,
    serialNumber,
    identifier,
    telemetry,
    templeCharging:
      templeCharging.left || templeCharging.right ? templeCharging : null,
    scalarState,
  };
}

export function bytesToBase64(input) {
  const bytes = asBytes(input);
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

export function base64ToBytes(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

export function formatBytes(value) {
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KiB`;
  return `${(value / 1024 / 1024).toFixed(2)} MiB`;
}
