'use client';

import { type ChangeEvent, Fragment, useMemo } from 'react';

import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Input } from '@/components/atoms';
import { Form, FormControl, FormField, FormItem } from '@/components/molecules';
import { type SubmitHandler, useForm, type Resolver, type UseFormReturn } from 'react-hook-form';
import { type AnySchema, object, type ObjectShape, string } from 'yup';

import { cn } from '@/lib/utils';

import { DropdownFormField, RequiredFieldWrapper } from './components';
import { type HeroFormField, type HeroFormValues } from './types';
import { emailValidationSchema } from './utils';

import { type HeroFormData } from '../../../types';

type Props = HeroFormData & {
  onSubmit: (data: HeroFormValues, form: UseFormReturn<HeroFormValues>) => void | Promise<void>;
};

export const HeroForm = ({ type, buttonText, fields, onSubmit }: Props) => {
  const defaultValues = useMemo(
    () =>
      fields.reduce<HeroFormValues>((acc, field) => {
        acc[String(field.slug)] = '';
        return acc;
      }, {}),
    [fields]
  );

  const schema = useMemo(() => {
    const populatedSchema: ObjectShape = {};

    fields.forEach((field) => {
      let fieldSchema: AnySchema;

      switch (field.type) {
        case 'email':
          fieldSchema = emailValidationSchema;
          break;
        case 'dropdown':
        case 'text':
        case 'promocode':
          fieldSchema = string();
          break;
        default:
          return;
      }

      populatedSchema[field.slug] = field.required ? fieldSchema.required('This field is required') : fieldSchema;
    });

    return object(populatedSchema);
  }, [fields]);

  const form = useForm<HeroFormValues>({
    resolver: yupResolver(schema) as Resolver<HeroFormValues>,
    defaultValues,
  });

  const hasFieldError = Object.values(form.formState.errors).some(Boolean);

  const renderFormFields = (field: HeroFormField) => {
    const { placeholder, slug, required } = field;

    switch (field.type) {
      case 'email':
        return (
          <FormField
            control={form.control}
            name={slug}
            render={({ field, fieldState, formState }) => {
              const inputField = (
                <FormControl>
                  <Input
                    inputMode="email"
                    placeholder={placeholder}
                    {...field}
                    error={fieldState.error?.message}
                    invalid={fieldState.invalid || !!formState.errors.generalError?.message}
                    className={cn('font-regular px-4 py-3 text-base', {
                      'h-12': type === 'long',
                      'bg-grey-300 h-13 border-transparent px-3 py-3.5 focus:bg-surface-default max-md:h-12 max-md:py-3':
                        type === 'short',
                      'bg-surface-default': type === 'short' && field.value,
                    })}
                    size="lg"
                  />
                </FormControl>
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

      case 'dropdown':
        return <DropdownFormField {...field} control={form.control} />;

      case 'text':
      case 'promocode':
        return (
          <FormField
            control={form.control}
            name={slug}
            render={({ field, fieldState, formState }) => {
              const inputField = (
                <FormControl>
                  <Input
                    placeholder={placeholder}
                    {...field}
                    error={fieldState.error?.message}
                    invalid={fieldState.invalid || !!formState.errors.generalError?.message}
                    className="font-regular h-12 px-4 py-3 text-base"
                    size="lg"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      field.onChange(e);
                      if (fieldState.invalid) {
                        form.clearErrors(slug);
                      }
                    }}
                  />
                </FormControl>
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
    }
  };

  const handleSubmit: SubmitHandler<HeroFormValues> = (data) => onSubmit(data, form);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className={cn({
          'rounded-2lg bg-grey-200 max-xs:px-6 max-xs:py-8 w-120 p-10 max-md:w-full max-md:px-[137px]': type === 'long',
          'max-xs:w-full max-xs:pt-0 w-100 pt-7 max-md:pt-2': type === 'short',
        })}
      >
        <div className={cn('mb-4', type === 'long' && 'mb-6 flex flex-col gap-3')}>
          {fields.map((field) => (
            <Fragment key={field.id}>{renderFormFields(field)}</Fragment>
          ))}
        </div>
        <Button size="lg" className="h-13 w-full py-4 text-base font-semibold" type="submit" disabled={hasFieldError}>
          {buttonText}
        </Button>
      </form>
    </Form>
  );
};
