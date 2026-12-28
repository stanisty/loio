import type {Meta, StoryObj} from '@storybook/react-vite';
import {
  Button, Container,
  Form,
  FormControl,
  FormDescription,
  FormField, FormHeader,
  FormItem,
  FormMessage,
  Input
} from "@/components";
import * as yup from "yup";
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';

const meta: Meta = {
  title: 'Components/Molecules/Form',
  component: Form,
}

export default meta;

const schema = yup.object({
  username: yup.string()
})

export const Basic: StoryObj = {
  render: () => {
    const form = useForm<yup.InferType<typeof schema>>({
      resolver: yupResolver(schema)
    })

    const onSubmit = (data: yup.InferType<typeof schema>) => {
      console.log(data);
    }

    return (
      <Container>
        <Form {...form}>
          <FormHeader title='Form' subTitle='Sub title' className='mb-4'/>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="username"
              render={({field}) => (
                <FormItem>
                  <FormControl>
                    <Input label='UserName' placeholder="shadcn" {...field} />
                  </FormControl>
                  <FormDescription>
                    This is your public display name.
                  </FormDescription>
                  <FormMessage/>
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </Container>
    )
  }
}
