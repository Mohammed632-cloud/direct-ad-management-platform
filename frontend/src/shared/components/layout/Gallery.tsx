import React from 'react'
import { Button, buttonVariants } from '../../components/ui/button'
import { Checkbox } from '../../components/ui/checkbox'
import FloatingLabelSelect from '../../components/ui/FloatingLabelSelect'
import { SimpleSelect } from '../../components/ui/SimpleSelect'
import { SimpleMultiSelect } from '../../components/ui/SimpleMultiSelect'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '../../components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../../components/ui/alert-dialog'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion'
import { Badge } from '../../components/ui/badge'
import { Progress } from '../../components/ui/progress'
import { DatePicker, DateRangePicker } from '../../components/ui/date-picker'
import { CopyButton } from '../../components/ui/CopyButton'
import { FormInput } from '../../components/ui/FormInput'
import { FormSelect } from '../../components/ui/FormSelect'
import { FloatingLabelTextarea } from '../../components/ui/FloatingLabelTextarea'
import { SimpleFloatingSelect } from '../../components/ui/SimpleFloatingSelect'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'

const CodeBlock: React.FC<{ lines: string[] }> = ({ lines }) => (
  <pre className="mt-3 overflow-x-auto rounded-md bg-slate-900 p-3 text-xs text-slate-100">
    <code>{lines.join('\n')}</code>
  </pre>
)

const Section: React.FC<{
  title: string
  description?: string
  imports?: string | string[]
  usage?: string | string[]
  children: React.ReactNode
}> = ({ title, description, imports, usage, children }) => {
  const importLines = Array.isArray(imports) ? imports : imports ? [imports] : []
  const usageLines = Array.isArray(usage) ? usage : usage ? [usage] : []
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
      {(importLines.length > 0 || usageLines.length > 0) && (
        <CodeBlock lines={[...importLines, ...(usageLines.length ? ['// Usage:', ...usageLines] : [])]} />
      )}
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  )
}

export const Gallery: React.FC = () => {
  const [checked, setChecked] = React.useState(false)
  const [sel, setSel] = React.useState('')
  const [multi, setMulti] = React.useState<string[]>([])
  const [formText, setFormText] = React.useState('')
  const [formArea, setFormArea] = React.useState('')
  const [formSelect, setFormSelect] = React.useState<string | number>('')
  const [floatInput, setFloatInput] = React.useState('')
  const [floatArea, setFloatArea] = React.useState('')
  const [floatSel, setFloatSel] = React.useState('')
  const [basicInput, setBasicInput] = React.useState('')
  const [basicTextarea, setBasicTextarea] = React.useState('')
  const options = [
    { value: 'alpha', label: 'Alpha' },
    { value: 'beta', label: 'Beta' },
    { value: 'gamma', label: 'Gamma' },
  ]

  return (
    <div
      className={
        // Subtle animated gradient with a radial pattern overlay
        "min-h-screen h-screen overflow-y-auto bg-gradient-to-br from-slate-50 via-sky-50 to-indigo-50 " +
        "[background-image:radial-gradient(40rem_20rem_at_120%_-10%,rgba(126, 179, 222, 0.93),transparent),radial-gradient(50rem_30rem_at_-20%_0%,rgba(56, 191, 248, 0.91),transparent)]"
      }
    >
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-2xl bg-white/60 backdrop-blur-md ring-1 ring-white/40 p-6">
          <h1 className="text-2xl font-bold text-slate-900">Component Gallery</h1>
          <p className="mt-1 text-slate-600">Browse components grouped by type and category.</p>
        </div>

        {/* Category: Actions */}
        <div className="mt-8 space-y-5">
          <h2 className="text-xl font-semibold text-slate-800">Actions</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Section
              title="Buttons"
              description="Variants and sizes"
              imports={[`import { Button } from '../shared/components/ui/button'`]}
              usage={[`<Button variant=\"default\">Primary</Button>`]}
            >
              <div className="flex flex-wrap gap-2">
                <Button variant="default">Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <a className={buttonVariants({ variant: 'default' })}>As link</a>
              </div>
            </Section>
          </div>
        </div>

        {/* Category: Inputs */}
        <div className="mt-10 space-y-5">
          <h2 className="text-xl font-semibold text-slate-800">Inputs</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Section
              title="Checkbox"
              imports={[`import { Checkbox } from '../shared/components/ui/checkbox'`]}
              usage={[`<Checkbox checked={value} onCheckedChange={setValue} />`]}
            >
              <div className="flex items-center gap-3">
                <Checkbox checked={checked} onCheckedChange={(c: any) => setChecked(!!c)} />
                <span className="text-sm text-slate-700">Checked: {checked ? 'true' : 'false'}</span>
              </div>
            </Section>
            <Section
              title="Selects"
              description="SimpleSelect, MultiSelect, FloatingLabelSelect"
              imports={[
                `import { SimpleSelect } from '../shared/components/ui/SimpleSelect'`,
                `import { SimpleMultiSelect } from '../shared/components/ui/SimpleMultiSelect'`,
                `import FloatingLabelSelect from '../shared/components/ui/FloatingLabelSelect'`,
              ]}
            >
              <div className="grid gap-4">
                <div>
                  <div className="text-sm text-slate-700 mb-1">SimpleSelect</div>
                  <SimpleSelect placeholder="Choose option" value={sel} options={options} onChange={setSel} />
                </div>
                <div>
                  <div className="text-sm text-slate-700 mb-1">SimpleMultiSelect</div>
                  <SimpleMultiSelect placeholder="Choose many" value={multi} options={options} onChange={setMulti} />
                </div>
                <div>
                  <div className="text-sm text-slate-700 mb-1">FloatingLabelSelect</div>
                  <FloatingLabelSelect label="Select label" value={sel} onChange={setSel} options={options} />
                </div>
              </div>
            </Section>
            <Section
              title="Date Pickers"
              imports={[`import { DatePicker, DateRangePicker } from '../shared/components/ui/date-picker'`]}
            >
              <div className="space-y-4">
                <DatePicker />
                <DateRangePicker />
              </div>
            </Section>

            <Section
              title="Form Input"
              imports={[`import { FormInput } from '../shared/components/ui/FormInput'`]}
              usage={[`<FormInput label=\"Name\" value={value} onChange={setValue} />`]}
            >
              <FormInput
                label="Name"
                value={formText}
                onChange={setFormText}
                placeholder="Enter name"
              />
            </Section>

            <Section
              title="Form Textarea"
              imports={[`import { FormInput } from '../shared/components/ui/FormInput'`]}
              usage={[`<FormInput type=\"textarea\" label=\"Description\" value={value} onChange={setValue} />`]}
            >
              <FormInput
                type="textarea"
                label="Description"
                value={formArea}
                onChange={setFormArea}
                rows={4}
                placeholder="Type details"
              />
            </Section>

            <Section
              title="Form Select"
              imports={[`import { FormSelect } from '../shared/components/ui/FormSelect'`]}
              usage={[`<FormSelect label=\"Category\" value={value} onChange={setValue} options={options} />`]}
            >
              <FormSelect
                label="Category"
                value={formSelect}
                onChange={(v: string) => setFormSelect(v)}
                options={options}
              />
            </Section>

            <Section
              title="Input"
              imports={[`import { Input } from '../shared/components/ui/input'`]}
              usage={[`<Input value={value} onChange={(e) => setValue(e.target.value)} />`]}
            >
              <Input
                value={basicInput}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBasicInput(e.target.value)}
                placeholder="Type here"
              />
            </Section>

            <Section
              title="Textarea"
              imports={[`import { Textarea } from '../shared/components/ui/textarea'`]}
              usage={[`<Textarea value={value} onChange={(e) => setValue(e.target.value)} />`]}
            >
              <Textarea
                value={basicTextarea}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBasicTextarea(e.target.value)}
                rows={4}
                placeholder="Write more..."
              />
            </Section>

            <Section
              title="Floating Label Textarea"
              imports={[`import { FloatingLabelTextarea } from '../shared/components/ui/FloatingLabelTextarea'`]}
            >
              <FloatingLabelTextarea
                label="Notes"
                value={floatArea}
                onChange={setFloatArea}
                rows={3}
                placeholder="Write here"
              />
            </Section>

            <Section
              title="Floating Dropdown"
              imports={[`import { SimpleFloatingSelect } from '../shared/components/ui/SimpleFloatingSelect'`]}
              usage={[`<SimpleFloatingSelect value={value} onChange={setValue} options={options} searchable />`]}
            >
              <SimpleFloatingSelect
                label="Assignee"
                value={floatSel}
                onChange={setFloatSel}
                options={options}
                searchable
              />
            </Section>
          </div>
        </div>

        {/* Category: Overlays */}
        <div className="mt-10 space-y-5">
          <h2 className="text-xl font-semibold text-slate-800">Overlays</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Section title="Dialog">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Example Dialog</DialogTitle>
                  </DialogHeader>
                  <p className="text-sm text-slate-600">This is a simple dialog content area.</p>
                  <DialogFooter>
                    <Button variant="secondary">Close</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </Section>
            <Section title="Alert Dialog">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Delete</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the item.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </Section>
          </div>
        </div>

        {/* Category: Disclosure */}
        <div className="mt-10 space-y-5">
          <h2 className="text-xl font-semibold text-slate-800">Disclosure</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Section title="Accordion">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Section One</AccordionTrigger>
                  <AccordionContent>
                    Content for section one. Place any elements here.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Section Two</AccordionTrigger>
                  <AccordionContent>
                    Content for section two.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Section>
            <Section title="Badges & Progress">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="ocean">Ocean</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
              <div className="mt-3 space-y-2">
                <Progress value={25} />
                <Progress value={60} />
                <Progress value={90} />
              </div>
            </Section>
          </div>
        </div>

        {/* Category: Utilities */}
        <div className="mt-10 space-y-5">
          <h2 className="text-xl font-semibold text-slate-800">Utilities</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Section title="Copy Button">
              <div className="flex items-center gap-3">
                <CopyButton text="Copied from Gallery" />
                <span className="text-sm text-slate-600">Click to copy sample text</span>
              </div>
            </Section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gallery


