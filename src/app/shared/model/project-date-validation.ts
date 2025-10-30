import { AbstractControl, ValidationErrors, Validator, ValidatorFn } from "@angular/forms";
import { DatePipe } from '@angular/common';
export class CustomCurrentDateValidators {
    datePipeString: string = "";
    constructor(private datepipe: DatePipe) {
    }
    static currentDateValidation(endDateField: string, projectStatusId: string, errorName: string = 'currentDateError', closeDateError: string = 'futureDateError'): ValidatorFn {
        return (formGroup: AbstractControl): { [key: string]: boolean } | null => {
            const endDate = formGroup.get(endDateField)?.value;
            const StatusId = formGroup.get(projectStatusId)?.value;
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
            var yyyy = today.getFullYear();
            const todayDate = yyyy + '-' + mm + '-' + dd;
            if ((endDate !== "" && StatusId != "") && endDate <= todayDate) {
                if (StatusId === "1") {
                    return { [errorName]: true };
                } else {
                    const hasError = formGroup.get(projectStatusId)?.hasError('currentDateError');
                    if (hasError) {
                        formGroup.get(projectStatusId)?.clearValidators();
                        formGroup.get(projectStatusId)?.updateValueAndValidity();
                    }
                }
            }
            else if (endDate !== "" && StatusId != "" && endDate >= todayDate) {
                if (StatusId === "6" || StatusId === "2") {
                    return { [closeDateError]: true };
                } else {
                    const hasError = formGroup.get(projectStatusId)?.hasError('futureDateError');
                    if (hasError) {
                        formGroup.get(projectStatusId)?.clearValidators();
                        formGroup.get(projectStatusId)?.updateValueAndValidity();
                    }
                }
            } else {
                const hasError = formGroup.get(projectStatusId)?.hasError('currentDateError');
                if (hasError) {
                    formGroup.get(projectStatusId)?.clearValidators();
                    formGroup.get(projectStatusId)?.updateValueAndValidity();
                }
            }
            return null;
        };
    }
}

export class DescriptionValidator {
    static descriptionValidateLength(Description: string, errorName: string = 'DecriptionValidator'): ValidatorFn {
        return (formGroup: AbstractControl): { [key: string]: boolean } | null => {
            const descrption = formGroup.get(Description)?.value;
            if (descrption !== "") {
                if (descrption.length == 200)
                    return { [errorName]: true };
            }
            return null;
        };
    }
}