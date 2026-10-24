# MyMeds - Add Medicine (UC-1)

**CS445 Software Engineering**  
**Feature:** Add Medicine

This page explains how the Add Medicine feature should work. We used our MyMeds SRS and picked some clear rules so we can test the feature.

## Steps 5-6: Rules and examples

### R1. Medicine name

The user must enter a medicine name. We will remove extra spaces from the beginning and end of the name. If nothing is left, the name is not valid.

- Name: `"   "`, time: `09:00` -> Show an error. Do not save.
- Name: `"A"`, time: `09:00` -> Accept the name.
- Name: `" Vitamin D "`, time: `09:00` -> Save the name as `Vitamin D`.

**Boundary:** An empty name is not allowed, but a name with one character is allowed.

### R2. Reminder time

For this version, we plan to use 24-hour time in `HH:MM` format. The first valid time is `00:00` and the last valid time is `23:59`.

- `23:59` -> Valid.
- `24:00` -> Not valid.
- `09:30` -> Valid.

**Boundary:** `23:59` is allowed, but `24:00` is not.

### R3. Missing or wrong information

The website should show an error if the name or time is missing, or if the time is not valid. It should not save the medicine until the user fixes the information.

- Name: `Vitamin D`, no time -> Show a time error. Save nothing.
- No name, time: `09:00` -> Show a name error. Save nothing.
- Name: `Vitamin D`, time: `09:00` -> Save one medicine.

**Boundary:** Both required fields must have valid values before Save works.

### R4. Show and keep saved medicines

After saving, the user should see the medicine name and time in the medicine list. The saved information should still be there after refreshing the page in the same browser profile.

- Save `Vitamin D` at `09:00` -> The list shows `Vitamin D - 09:00`.
- Refresh the page in the same browser profile -> `Vitamin D - 09:00` is still there.

**Still to decide:** Our SRS does not say whether users can save the same medicine name twice or how long a medicine name can be. We need to agree on those rules before coding.

## Step 7: Acceptance criteria (Given / When / Then)

| ID | Given | When | Then | SRS / use case |
| --- | --- | --- | --- | --- |
| M-AC1 | The Add Medicine form is open. | The user enters `Vitamin D` and `09:00`, then clicks Save. | One new `Vitamin D - 09:00` entry appears in the medicine list. | REQ-1, REQ-2; UC-1 step 5 |
| M-AC2 | The name box has only spaces and the time is `09:00`. | The user clicks Save. | The page asks for a medicine name. Nothing is saved. | REQ-5; UC-1 alternative flow |
| M-AC3 | The name is `Vitamin D` and the time is empty. | The user clicks Save. | The page asks for a reminder time. Nothing is saved. | REQ-5; UC-1 alternative flow |
| M-AC4 | The name is `Vitamin D` and the time is `24:00`. | The user clicks Save. | The page shows an invalid-time error. Nothing is saved. | REQ-1; our proposed time rule |
| M-AC5 | `Vitamin D - 00:00` has already been saved. | The user refreshes the page in the same browser profile. | The medicine still appears with the same time. | REQ-15 |

## Step 8: JavaScript function plan

We can use these functions to test the rules without opening the website. They do not change the page or save anything by themselves.

```text
normalizeMedicineName(name) -> name without spaces at the start or end
isValidDailyTime(time) -> true or false
validateMedicine(name, time) -> { valid, errors, medicine }
addMedicineToList(medicines, medicine) -> updated medicine list
serializeMedicines(medicines) -> JSON text
parseMedicines(json) -> medicine list
```

The first four functions help us check the form rules and the medicine list. The last two help us check how the data can be changed to and from JSON. We still need a browser test for M-AC5 because a function alone cannot check what happens after a page refresh.

## Step 9: Test cases

We chose **M-AC4** because the time has a clear boundary.

| Test | Input | Expected result |
| --- | --- | --- |
| Just inside the limit | `isValidDailyTime("23:59")` | `true` |
| Just outside the limit | `isValidDailyTime("24:00")` | `false` |
| Normal time | `isValidDailyTime("14:30")` | `true` |
| Start of the day | `isValidDailyTime("00:00")` | `true` |

We can also check the missing-name rule:

| Test | Input | Expected result |
| --- | --- | --- |
| Blank name | `validateMedicine("   ", "09:00")` | `valid` is `false`, with a name error |

---

