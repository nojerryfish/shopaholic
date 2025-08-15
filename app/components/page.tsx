import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardSubtitle,
  CardTitle,
} from '@/components/ui/Card';
import { Checkbox } from '@/components/ui/Checkbox';
import { Input } from '@/components/ui/Input';
import { Radio } from '@/components/ui/Radio';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import React from 'react';

export const metadata = {
  title: 'Component Demo',
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h2 className="heading-3">{title}</h2>
    <div className="flex flex-wrap gap-4 items-start">{children}</div>
  </section>
);

const ComponentsPage = () => {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="heading-2 mb-2">UI Component Demo</h1>
          <p className="paragraph-muted max-w-prose">
            A quick visual reference of base styles, interactive elements, and dark mode theming.
          </p>
        </div>
      </div>

      <Section title="Buttons">
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button size="sm" variant="primary">
          Small
        </Button>
        <Button size="lg" variant="primary">
          Large
        </Button>
        <Button disabled>Disabled</Button>
      </Section>

      <Section title="Inputs">
        <div className="w-64 space-y-3">
          <Input name="email" type="email" placeholder="Email" />
          <Input name="name" placeholder="Name" />
          <Input name="error" placeholder="With error" error="Required field" />
        </div>
      </Section>

      <Section title="Form Elements">
        <div className="grid gap-6 md:grid-cols-2 w-full max-w-3xl">
          <div className="space-y-4">
            <Select
              name="country"
              label="Country"
              description="Choose your location"
              defaultValue=""
            >
              <option value="" disabled>
                Select country
              </option>
              <option value="us">United States</option>
              <option value="ca">Canada</option>
              <option value="uk">United Kingdom</option>
            </Select>
            <Textarea
              name="bio"
              label="Bio"
              placeholder="A short bio..."
              description="Max 300 characters"
            />
          </div>
          <div className="space-y-6">
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium mb-1">Notifications</legend>
              <Checkbox
                name="emailNotifs"
                label="Email"
                description="Receive updates via email"
                defaultChecked
              />
              <Checkbox name="smsNotifs" label="SMS" description="Receive text messages" />
              <Checkbox
                name="pushNotifs"
                label="Push"
                description="Device push notifications"
                indeterminate
              />
            </fieldset>
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium mb-1">Plan</legend>
              <Radio
                name="plan"
                value="free"
                label="Free"
                description="Basic features"
                defaultChecked
              />
              <Radio name="plan" value="pro" label="Pro" description="Pro features" />
              <Radio name="plan" value="enterprise" label="Enterprise" description="All features" />
            </fieldset>
          </div>
        </div>
      </Section>

      <Section title="Cards">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Simple Card</CardTitle>
            <CardSubtitle>Subtitle text</CardSubtitle>
          </CardHeader>
          <CardContent>
            This is an example card. It adapts to dark mode automatically using CSS variables.
          </CardContent>
          <CardFooter>
            <Button variant="primary" size="sm">
              Action
            </Button>
            <Button variant="outline" size="sm">
              Secondary
            </Button>
          </CardFooter>
        </Card>
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Another Card</CardTitle>
            <CardSubtitle>With description</CardSubtitle>
          </CardHeader>
          <CardContent>
            Cards support hover elevation and internal structure elements for consistent spacing.
          </CardContent>
        </Card>
      </Section>

      <Section title="Typography & Links">
        <div className="space-y-3 max-w-xl">
          <h2 className="heading-display-1">Display 1 Hero Heading</h2>
          <h2 className="heading-display-2">Display 2 Large Heading</h2>
          <h1 className="heading-1">Heading 1</h1>
          <h2 className="heading-2">Heading 2</h2>
          <h3 className="heading-3">Heading 3</h3>
          <h4 className="heading-4">Heading 4</h4>
          <h5 className="heading-5">Heading 5</h5>
          <h6 className="heading-6">Heading 6</h6>
          <h3 className="heading-3 heading-muted">Muted Heading</h3>
          <h3 className="heading-3 heading-accent">Accent Heading</h3>
          <h3 className="heading-3 heading-gradient">Gradient Heading</h3>
          <p className="paragraph">
            Paragraph body text shows comfortable line height. You can also use the{' '}
            <a href="#demo" className="link">
              link style
            </a>{' '}
            for inline actions.
          </p>
          <p className="paragraph-muted">
            Muted paragraph text is useful for descriptions or secondary content.
          </p>
          <code>inline code snippet</code>
          <pre className="p-3 rounded-md bg-[var(--bg-inset)] overflow-auto text-sm">
            <code>{`const greet = (name: string) => console.log('Hello '+ name);`}</code>
          </pre>
        </div>
      </Section>
    </main>
  );
};

export default ComponentsPage;
