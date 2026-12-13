---
search:
  boost: 10.0
---

# Class: Fate 


_What became of a person in the Holocaust, as far as the record shows, the facts it rests on and its review._



<div data-search-exclude markdown="1">



URI: [pc:Fate](https://pruzhany.org/ns/sourced-entities#Fate)





```mermaid
 classDiagram
    class Fate
    click Fate href "../Fate/"
      Fate : before_invasion_death_date
        
      Fate : confidence
        
          
    
        
        
        Fate --> "1" Confidence : confidence
        click Confidence href "../Confidence/"
    

        
      Fate : outcome
        
          
    
        
        
        Fate --> "1" FateOutcomes : outcome
        click FateOutcomes href "../FateOutcomes/"
    

        
      Fate : rests_on
        
      Fate : review
        
          
    
        
        
        Fate --> "1" Review : review
        click Review href "../Review/"
    

        
      Fate : summary
        
      
```




<!-- no inheritance hierarchy -->

## Slots

| Name | Cardinality and Range | Description | Inheritance |
| ---  | --- | --- | --- |
| [outcome](outcome.md) | 1 <br/> [FateOutcomes](FateOutcomes.md) | What became of the person: unknown, perished, survived, died before, or not applicable. | direct |
| [confidence](confidence.md) | 1 <br/> [Confidence](Confidence.md) | How sure the outcome is. | direct |
| [rests_on](rests_on.md) | 1..* <br/> [String](String.md) | The facts the outcome rests on, by their ids in the record. | direct |
| [review](review.md) | 1 <br/> [Review](Review.md) | Whether a person has reviewed the outcome. | direct |
| [summary](summary.md) | 0..1 <br/> [String](String.md) | A short summary in words. | direct |
| [before_invasion_death_date](before_invasion_death_date.md) | 0..1 <br/> [IsoYearMonthOrDay](IsoYearMonthOrDay.md) | For a perished person who died before the German invasion of 22 June 1941 that reached Pruzhany, the date of death, as far as it is known. Present only once that date was checked against its sources and judged to stand; the site then says the person died on that date, before the German invasion of June 1941. A death before the invasion may have come under German rule elsewhere, so the phase is named by that date, never by a regime. | direct |





## Usages

| used by | used in | type | used |
| ---  | --- | --- | --- |
| [SharedPerson](SharedPerson.md) | [fate](fate.md) | range | [Fate](Fate.md) |




## Rules


### 

| Rule Applied | Preconditions | Postconditions | Elseconditions |
|--------------|---------------|----------------|----------------|
| slot_conditions |```{'outcome': {'equals_string_in': ['unknown', 'survived', 'died_before', 'not_applicable']}}``` |```{'before_invasion_death_date': {'required': False, 'pattern': '^$'}}``` | |












## Identifier and Mapping Information





### Schema Source


* from schema: https://pruzhany.org/ns/shared_record




## Mappings

| Mapping Type | Mapped Value |
| ---  | ---  |
| self | pc:Fate |
| native | pc:Fate |






## LinkML Source

<!-- TODO: investigate https://stackoverflow.com/questions/37606292/how-to-create-tabbed-code-blocks-in-mkdocs-or-sphinx -->

### Direct

<details>
```yaml
name: Fate
description: What became of a person in the Holocaust, as far as the record shows,
  the facts it rests on and its review.
from_schema: https://pruzhany.org/ns/shared_record
rank: 1000
attributes:
  outcome:
    name: outcome
    description: 'What became of the person: unknown, perished, survived, died before,
      or not applicable.'
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    domain_of:
    - Fate
    range: FateOutcomes
    required: true
  confidence:
    name: confidence
    description: How sure the outcome is.
    from_schema: https://pruzhany.org/ns/sourced_entities
    domain_of:
    - CrossReference
    - Fate
    range: Confidence
    required: true
  rests_on:
    name: rests_on
    description: The facts the outcome rests on, by their ids in the record.
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    domain_of:
    - Fate
    range: string
    required: true
    multivalued: true
  review:
    name: review
    description: Whether a person has reviewed the outcome.
    from_schema: https://pruzhany.org/ns/sourced_entities
    domain_of:
    - Fact
    - Fate
    range: Review
    required: true
    inlined: true
  summary:
    name: summary
    description: A short summary in words.
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    domain_of:
    - Fate
    range: string
  before_invasion_death_date:
    name: before_invasion_death_date
    description: For a perished person who died before the German invasion of 22 June
      1941 that reached Pruzhany, the date of death, as far as it is known. Present
      only once that date was checked against its sources and judged to stand; the
      site then says the person died on that date, before the German invasion of June
      1941. A death before the invasion may have come under German rule elsewhere,
      so the phase is named by that date, never by a regime.
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    domain_of:
    - Fate
    range: IsoYearMonthOrDay
rules:
- preconditions:
    slot_conditions:
      outcome:
        name: outcome
        equals_string_in:
        - unknown
        - survived
        - died_before
        - not_applicable
  postconditions:
    slot_conditions:
      before_invasion_death_date:
        name: before_invasion_death_date
        required: false
        pattern: ^$
  description: 'A death date before the invasion comes only with a perished fate:
    on any other outcome it would have to be empty, which a date never is.'

```
</details>

### Induced

<details>
```yaml
name: Fate
description: What became of a person in the Holocaust, as far as the record shows,
  the facts it rests on and its review.
from_schema: https://pruzhany.org/ns/shared_record
rank: 1000
attributes:
  outcome:
    name: outcome
    description: 'What became of the person: unknown, perished, survived, died before,
      or not applicable.'
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    owner: Fate
    domain_of:
    - Fate
    range: FateOutcomes
    required: true
  confidence:
    name: confidence
    description: How sure the outcome is.
    from_schema: https://pruzhany.org/ns/sourced_entities
    owner: Fate
    domain_of:
    - CrossReference
    - Fate
    range: Confidence
    required: true
  rests_on:
    name: rests_on
    description: The facts the outcome rests on, by their ids in the record.
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    owner: Fate
    domain_of:
    - Fate
    range: string
    required: true
    multivalued: true
  review:
    name: review
    description: Whether a person has reviewed the outcome.
    from_schema: https://pruzhany.org/ns/sourced_entities
    owner: Fate
    domain_of:
    - Fact
    - Fate
    range: Review
    required: true
    inlined: true
  summary:
    name: summary
    description: A short summary in words.
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    owner: Fate
    domain_of:
    - Fate
    range: string
  before_invasion_death_date:
    name: before_invasion_death_date
    description: For a perished person who died before the German invasion of 22 June
      1941 that reached Pruzhany, the date of death, as far as it is known. Present
      only once that date was checked against its sources and judged to stand; the
      site then says the person died on that date, before the German invasion of June
      1941. A death before the invasion may have come under German rule elsewhere,
      so the phase is named by that date, never by a regime.
    from_schema: https://pruzhany.org/ns/sourced_entities
    rank: 1000
    owner: Fate
    domain_of:
    - Fate
    range: IsoYearMonthOrDay
rules:
- preconditions:
    slot_conditions:
      outcome:
        name: outcome
        equals_string_in:
        - unknown
        - survived
        - died_before
        - not_applicable
  postconditions:
    slot_conditions:
      before_invasion_death_date:
        name: before_invasion_death_date
        required: false
        pattern: ^$
  description: 'A death date before the invasion comes only with a perished fate:
    on any other outcome it would have to be empty, which a date never is.'

```
</details></div>
