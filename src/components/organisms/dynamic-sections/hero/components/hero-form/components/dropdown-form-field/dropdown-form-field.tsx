import { ChevronsUpDownIcon } from '@/icons';
import { Input } from '@/components/atoms';
import { FormControl, FormField, FormItem } from '@/components/molecules';
import { type UseFormReturn } from 'react-hook-form';

import { DropdownInput } from '../dropdown-input/dropdown-input';
import { RequiredFieldWrapper } from '../required-wrapper/required-field-wrapper';

import { type HeroFormField } from '../../types';

type Props = {
  control: UseFormReturn['control'];
} & HeroFormField;

export const DropdownFormField = ({ placeholder, required, dropdownOptions, control, slug }: Props) => {
  return (
    <FormField
      control={control}
      name={slug}
      render={({ field, fieldState, formState }) => {
        const inputField = (
          <DropdownInput
            trigger={
              <button className="w-full text-left focus-visible:outline-0">
                <FormControl>
                  <Input
                    type="text"
                    placeholder={placeholder}
                    {...field}
                    error={fieldState.error?.message}
                    invalid={fieldState.invalid || !!formState.errors.generalError?.message}
                    className="font-regular h-12 px-4 py-3 text-base"
                    size="lg"
                    rightIcon={<ChevronsUpDownIcon className="text-dark-100 size-4" />}
                  />
                </FormControl>
              </button>
            }
            options={dropdownOptions}
            onClick={field.onChange}
          />
        );

        return (
          <FormItem>
            <RequiredFieldWrapper placeholder={placeholder} showAsterisk={!!required && !field.value}>
              {inputField}
            </RequiredFieldWrapper>
          </FormItem>
        );
      }}
    />
  );
};
