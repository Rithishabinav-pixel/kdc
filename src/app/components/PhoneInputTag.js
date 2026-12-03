"use client";

import { Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function PhoneInputTag({ name, control, rules = {}, value, onChange }) {
    if (!control) {
        return (
            <div className="mobile_code">
                <PhoneInput
                    country="in"
                    enableSearch={true}
                    countryCodeEditable={false}
                    value={value || ""}
                    onChange={onChange}
                    inputProps={{
                        name,
                        required: !!rules.required,
                        placeholder: "Mobile Number"
                    }}
                />
            </div>
        );
    }
    return (
        <div className="mobile_code">
            <Controller
                name={name}
                control={control}
                rules={{
                    ...rules,
                    validate: {
                        validLength: value =>
                            (value && value.length >= 10) || "Enter a valid mobile number",
                        ...rules.validate
                    }
                }}
                render={({ field }) => (
                    <PhoneInput
                        country="in"
                        enableSearch={true}
                        countryCodeEditable={false}
                        value={field.value || ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        inputProps={{
                            name: field.name,
                            required: !!rules.required,
                            placeholder: "Mobile Number"
                        }}
                    />
                )}
            />
        </div>
    );
}