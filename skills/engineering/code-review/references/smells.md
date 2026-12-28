# Code Smells

The code smells from Fowler's *Refactoring* that the agent that reviews the diff matches against the changed lines.

- The project's guideline files win: report no smell that a documented rule or an established pattern in the project endorses.
- A smell is a `suggestion` or a `nit`, and names the smell in its title.
- Report a smell only with its fix written out: the rewritten code or, when the fix crosses files, what moves and where it goes.
- Report nothing when no smell applies. The list is a set of cues, not a quota.

Each entry reads: what it is → how to fix it.

- **Mysterious Name:** a name that does not say what the thing does or holds → rename it, and give the new name.
- **Duplicated Code:** one rule encoded in several places, even in different forms → name the change to that rule that would require updating each place and give it one owner. Keep similar code separate when the rules can change independently.
- **Long Function:** a function that does several separable things → extract each into a function named for its purpose.
- **Long Parameter List:** more parameters than a caller can follow, or a flag that selects a behavior → pass an object, or split the function.
- **Global Data:** data that any part of the code can change → put it behind functions that control access.
- **Mutable Data:** shared data changed in place, so one part surprises another → return a new value, or limit who can change it.
- **Divergent Change:** one module changed for several unrelated reasons → split it by reason.
- **Shotgun Surgery:** one logical change that forces small edits in many places → bring what changes together into one module.
- **Feature Envy:** a function that uses another module's data more than its own → move it to that module.
- **Data Clumps:** the same few values that always travel together → give them one type.
- **Primitive Obsession:** a primitive that stands for a domain concept with its own rules → give the concept a small type.
- **Repeated Switches:** the same branching on the same value in several places → one map or polymorphism that every place shares.
- **Lazy Element:** a function, class, or file that adds nothing over its content → inline it.
- **Speculative Generality:** an abstraction, parameter, or option that nothing uses and the issue does not ask for → delete it.
- **Temporary Field:** a field that is set only in some cases → move it, with the code that uses it, to its own type.
- **Message Chains:** a caller that walks through several objects to reach one → hide the walk behind the first object.
- **Middle Man:** a class or function that mostly delegates → call the target directly.
- **Insider Trading:** modules that depend on each other's internal details → move the shared part to one owner, or go through a public interface.
- **Large Class:** a class with several responsibilities → extract each one.
- **Alternative Classes with Different Interfaces:** classes that do the same job behind different interfaces → give them one interface.
- **Refused Bequest:** a subclass that ignores or overrides most of what it inherits → replace the inheritance with delegation.
