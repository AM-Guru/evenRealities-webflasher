import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  FirmwareCatalogCoverageError,
  assertFirmwareCatalogCoversPinnedImages,
  compareFirmwareVersions,
  findUnservedPinnedImages,
  parseFirmwareVersion,
} from "../src/lib/catalogCoverage.js";
import { TEMPLE_FLASH_TARGETS } from "../src/lib/templeFlashTargets.js";

const LEGACY_TARGET_SHA256 =
  "5c1539fd39c599e6035f6a8ec0779ba687c250d342a24c21a39952fed6c56aa0";
const SUPERSEDED_ADVERTISED_CFW_2_2_8_7_SHA256 =
  "e9d9e8b30d5f240fb8e2fc157f552515cee4c785af6886840d420ec27e86f4e0";
const SUPERSEDED_ADVERTISED_CFW_2_2_8_8_SHA256 =
  "9a7ebf7b7989730ca30195af46219c188fff3c3023533b763d0ca5abf8243944";
const RETIRED_CFW_2_2_8_11_SHA256 =
  "be3922f3695e0b58a6b62f40f760b6c8754488c4e9a58c96b2c13e92ef33bd3a";
const SUPERSEDED_ADVERTISED_CFW_2_2_8_9_SHA256 =
  "742a0241f7ba34c6fb45c9a3ec616ba0be2b92f9c3e656b9824f6bc21a5513ca";
const WITHDRAWN_CFW_2_2_8_10_SHA256 =
  "3f99dcaf4c39a352402331f843f5beb7c115120f3800a7dacc568f9fe2e63e62";
const OFFICIAL_G2_2_2_7_14_SHA256 =
  "0fced0aebcc6c88db6f76dba34f91b805d842a5fc297bfd7fa6d6a34ec83cecb";
const OFFICIAL_G2_2_2_8_4_SHA256 =
  "df7b8bd18727765eba73be5ab836e0ee4cfd17b5e680046003b8d608d2fbfda7";
const OFFICIAL_G2_2_3_2_14_SHA256 =
  "26b6067665a441b779c47f6b95427b8b4bb5f502aaf527466dadce628aeb00b2";
const OFFICIAL_G2_2_4_0_24_SHA256 =
  "363198f8d543a5c1181d8a213e9077285cb865700a1885c8dc7c1b9324fd0e05";
const OFFICIAL_G2_2_4_1_4_SHA256 =
  "1706cf2fecf787a101a97e0abeb7646b55a5964cbcf1cb1c2015564d48bbe306";
const OFFICIAL_G2_2_5_0_14_SHA256 =
  "f6a55cd1826634830cf054897c9e8dbfa56705054db7e71bafaef1af608b652e";
const OFFICIAL_G2_2_3_0_24_SHA256 =
  "187ccf2bcc5c17a212106e8a376745511e8289c4232b634a7ea94b9bf25a0979";
const OFFICIAL_G2_2_2_10_10_SHA256 =
  "927879057685a4147c6ba1fe33e5f3740d3cc48f87141a9039204d94516e65b8";
const OFFICIAL_G2_2_2_9_22_SHA256 =
  "a03fbea9f68a9de6bc271daabb9f3a41c59053d1086622c76a4e990f829cc561";

// The catalog production actually served on 2026-07-28 and is older than the
// current official releases pinned by this build.
const STALE_PRODUCTION_CATALOG = [
  { id: "g2-custom-2.2.6.10", version: "2.2.6.10-preview", sha256: LEGACY_TARGET_SHA256 },
  {
    id: "g2-official-2.2.6.10",
    version: "2.2.6.10",
    sha256: "f4dfb0b49ad3de3c2daf17f8a27a157c3dc98411d6a0d3ab2cfd0918f41b9afa",
  },
];

test("parses versions that carry a channel suffix", () => {
  assert.deepEqual(parseFirmwareVersion("2.2.6.10-preview"), [2, 2, 6, 10]);
  assert.deepEqual(parseFirmwareVersion("2.2.6.11"), [2, 2, 6, 11]);
  assert.equal(parseFirmwareVersion("preview"), null);
  assert.equal(parseFirmwareVersion(null), null);
});

test("orders versions numerically, not lexically", () => {
  // The bug this guards: "2.2.6.9" sorts after "2.2.6.10" as a string.
  assert.equal(compareFirmwareVersions("2.2.6.11", "2.2.6.10"), 1);
  assert.equal(compareFirmwareVersions("2.2.6.10", "2.2.6.11"), -1);
  assert.equal(compareFirmwareVersions("2.2.6.10", "2.2.6.10-preview"), 0);
  assert.equal(compareFirmwareVersions("2.2.6.10", "nonsense"), null);
});

test("flags a pinned image the served library is too old to offer", () => {
  const missing = findUnservedPinnedImages({
    catalog: STALE_PRODUCTION_CATALOG,
    targets: TEMPLE_FLASH_TARGETS,
  });
  assert.deepEqual(
    missing.map((target) => target.imageSha256),
    [
      OFFICIAL_G2_2_5_0_14_SHA256,
      OFFICIAL_G2_2_4_1_4_SHA256,
      OFFICIAL_G2_2_4_0_24_SHA256,
      OFFICIAL_G2_2_3_2_14_SHA256,
      OFFICIAL_G2_2_3_0_24_SHA256,
      OFFICIAL_G2_2_2_10_10_SHA256,
      OFFICIAL_G2_2_2_9_22_SHA256,
      OFFICIAL_G2_2_2_8_4_SHA256,
      OFFICIAL_G2_2_2_7_14_SHA256,
    ],
    "newer official releases are newer than anything the stale catalog serves",
  );
});

test("blocks firmware mutation when the served library is behind the build", () => {
  assert.throws(
    () =>
      assertFirmwareCatalogCoversPinnedImages({
        catalog: STALE_PRODUCTION_CATALOG,
        targets: TEMPLE_FLASH_TARGETS,
      }),
    (error) => {
      assert.equal(error instanceof FirmwareCatalogCoverageError, true);
      assert.deepEqual(
        error.missingPinnedImages.map((target) => target.imageSha256),
        [
          OFFICIAL_G2_2_5_0_14_SHA256,
          OFFICIAL_G2_2_4_1_4_SHA256,
          OFFICIAL_G2_2_4_0_24_SHA256,
          OFFICIAL_G2_2_3_2_14_SHA256,
          OFFICIAL_G2_2_3_0_24_SHA256,
          OFFICIAL_G2_2_2_10_10_SHA256,
          OFFICIAL_G2_2_2_9_22_SHA256,
          OFFICIAL_G2_2_2_8_4_SHA256,
          OFFICIAL_G2_2_2_7_14_SHA256,
        ],
      );
      assert.match(error.message, /No device mutation was started/);
      return true;
    },
  );
});

test("offers only official firmware and covers every compiled writer target", async () => {
  const catalog = JSON.parse(
    await readFile(
      new URL("../public/firmware-updates/index.json", import.meta.url),
      "utf8",
    ),
  ).releases;
  assert.deepEqual(catalog.filter((release) => release.channel !== "official"), []);
  assert.equal(
    catalog.some((release) => release.sha256 === RETIRED_CFW_2_2_8_11_SHA256),
    false,
  );
  assert.equal(
    TEMPLE_FLASH_TARGETS.some(
      (target) => target.imageSha256 === RETIRED_CFW_2_2_8_11_SHA256,
    ),
    false,
  );
  assert.ok(catalog.some((release) => release.sha256 === OFFICIAL_G2_2_2_9_22_SHA256));
  assert.ok(catalog.some((release) => release.sha256 === OFFICIAL_G2_2_2_8_4_SHA256));
  assert.ok(catalog.some((release) => release.sha256 === OFFICIAL_G2_2_2_7_14_SHA256));
  assert.deepEqual(
    findUnservedPinnedImages({ catalog, targets: TEMPLE_FLASH_TARGETS }),
    [],
  );
  assert.deepEqual(
    assertFirmwareCatalogCoversPinnedImages({
      catalog,
      targets: TEMPLE_FLASH_TARGETS,
    }),
    { verified: true, missingPinnedImages: [] },
  );
});

test("excludes advertisement-patched custom firmware releases from both mutation paths", async () => {
  const catalog = JSON.parse(
    await readFile(
      new URL("../public/firmware-updates/index.json", import.meta.url),
      "utf8",
    ),
  ).releases;

  for (const digest of [
    SUPERSEDED_ADVERTISED_CFW_2_2_8_7_SHA256,
    SUPERSEDED_ADVERTISED_CFW_2_2_8_8_SHA256,
    SUPERSEDED_ADVERTISED_CFW_2_2_8_9_SHA256,
    WITHDRAWN_CFW_2_2_8_10_SHA256,
  ]) {
    assert.equal(
      catalog.some((release) => release.sha256 === digest),
      false,
      "an advertisement-patched package must not be offered",
    );
    assert.equal(
      TEMPLE_FLASH_TARGETS.some((target) => target.imageSha256 === digest),
      false,
      "an advertisement-patched package must not remain in a writer allowlist",
    );
  }
});

test("ships no custom firmware releases", async () => {
  const catalog = JSON.parse(
    await readFile(
      new URL("../public/firmware-updates/index.json", import.meta.url),
      "utf8",
    ),
  ).releases;
  const customReleases = catalog.filter((release) => release.channel === "custom");
  assert.deepEqual(customReleases, []);
});

test("says nothing when it cannot tell", () => {
  assert.deepEqual(findUnservedPinnedImages({}), []);
  assert.deepEqual(
    findUnservedPinnedImages({ catalog: [], targets: TEMPLE_FLASH_TARGETS }),
    [],
  );
  assert.deepEqual(
    findUnservedPinnedImages({
      catalog: [{ version: "not-a-version", sha256: "aa" }],
      targets: TEMPLE_FLASH_TARGETS,
    }),
    [],
  );
});
