import {
  changeCompany,
  getAllCompanies,
  updateDefaultCompany,
} from "@/api/companies";
import Button from "@/components/common/Button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { setAuthTokenCookie } from "@/service/auth";
import { useUser } from "@/store/features/user/useUser";
import { useAppDispatch } from "@/store/hooks";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { ArrowDownUp, Check, ChevronsUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const MAX_COMPANY_DISPLAY = 75;

type Company = {
  id: string | number;
  name: string;
};

interface ChangeCompanyProps {
  updateCompanies?: (companies: Company[]) => void;
  onCompanyChange?: () => void;
}

export const ChangeCompany: React.FC<ChangeCompanyProps> = ({
  updateCompanies,
  onCompanyChange,
}) => {
  const { user } = useUser();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [showChangeCompanyModal, setShowChangeCompanyModal] = useState(false);
  const [openPopover, setOpenPopover] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isUpdatingCompany, setIsUpdatingCompany] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isDefaultCompany, setIsDefaultCompany] = useState(false);

  const toggleModal = () => setShowChangeCompanyModal((prev) => !prev);

  const handleMakeDefaultCompany = useCallback(async () => {
    try {
      await updateDefaultCompany({
        loginGuid: user?.id as string,
        newCompanyId: selectedCompanyId,
      });
    } catch (error) {
      toast.error(getErrorFromApi(error));
    }
  }, [user, selectedCompanyId]);

  const handleChangeCompany = useCallback(async () => {
    if (!selectedCompanyId) return;

    setIsUpdatingCompany(true);
    try {
      const response = await changeCompany(selectedCompanyId);
      const token = response?.data?.token;

      if (token) {
        setAuthTokenCookie(token);
      }

      if (isDefaultCompany) {
        await handleMakeDefaultCompany();
      }

      // await dispatch(fetchUserProfile()).unwrap();
      toast.success("Company changed successfully");
      toggleModal();
      onCompanyChange?.();
      window.location.reload();
    } catch (error) {
      toast.error(getErrorFromApi(error));
    } finally {
      setIsUpdatingCompany(false);
    }
  }, [
    dispatch,
    router,
    selectedCompanyId,
    isDefaultCompany,
    handleMakeDefaultCompany,
    onCompanyChange,
  ]);

  const fetchCompanies = useCallback(async () => {
    try {
      const response = await getAllCompanies();
      const companyList: Company[] = response?.data ?? [];

      if (companyList.length) {
        setCompanies(companyList);
        updateCompanies?.(companyList);
      }
    } catch (error) {
      toast.error(getErrorFromApi(error));
    }
  }, [updateCompanies]);

  const selectedCompany = useMemo(() => {
    if (!selectedCompanyId) return null;
    return companies.find(
      (company) => String(company?.id) === selectedCompanyId
    );
  }, [companies, selectedCompanyId]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  useEffect(() => {
    if (!openPopover) {
      setSearchTerm("");
    }
  }, [openPopover]);

  useEffect(() => {
    if (!showChangeCompanyModal) {
      setSelectedCompanyId("");
      setOpenPopover(false);
      setSearchTerm("");
      setIsDefaultCompany(false);
    }
  }, [showChangeCompanyModal]);

  const filteredCompanies = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return companies;

    return companies.filter((company) => {
      const name = String(company?.name ?? "").toLowerCase();
      const id = String(company?.id ?? "").toLowerCase();
      return name.includes(term) || id.includes(term);
    });
  }, [companies, searchTerm]);

  const displayedCompanies = useMemo(() => {
    if (filteredCompanies.length <= MAX_COMPANY_DISPLAY) {
      return filteredCompanies;
    }
    return filteredCompanies.slice(0, MAX_COMPANY_DISPLAY);
  }, [filteredCompanies]);

  const hasMoreResults = filteredCompanies.length > displayedCompanies.length;

  return (
    <>
      <Button
        variant="ghost"
        className="w-full justify-start gap-2 text-primary hover:text-primary/80 hover:bg-primary/10"
        onClick={toggleModal}
      >
        <ArrowDownUp className="size-4" />
        Change Company
      </Button>

      {showChangeCompanyModal && (
        <Dialog
          open={showChangeCompanyModal}
          onOpenChange={setShowChangeCompanyModal}
        >
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>Change Company</DialogTitle>
              <DialogDescription>
                Select a company from the dropdown below:
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-3">
              <Label htmlFor="name-1">Company</Label>
              <Popover open={openPopover} onOpenChange={setOpenPopover}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={openPopover}
                    className="w-full justify-between"
                  >
                    <span className={cn("truncate", "text-gray-700")}>
                      {selectedCompany ? (
                        `${selectedCompany?.name} - (${selectedCompany?.id})`
                      ) : (
                        <span className="text-muted-foreground">
                          Select company
                        </span>
                      )}
                    </span>

                    <ChevronsUpDown
                      className="size-4 shrink-0 opacity-50"
                      aria-hidden="true"
                    />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-(--radix-popper-anchor-width) p-0"
                  disablePortal={true}
                  avoidCollisions={false}
                  sideOffset={5}
                >
                  <Command
                    shouldFilter={false}
                    className="max-h-[300px] overflow-y-auto"
                  >
                    <CommandInput
                      placeholder="Search company"
                      value={searchTerm}
                      onValueChange={setSearchTerm}
                    />
                    <CommandList>
                      <CommandEmpty>No company found.</CommandEmpty>
                      <CommandGroup>
                        {displayedCompanies.map((company) => {
                          const companyId = String(company?.id ?? "");
                          return (
                            <CommandItem
                              key={companyId}
                              value={companyId}
                              onSelect={(currentValue) => {
                                const value =
                                  currentValue === selectedCompanyId
                                    ? ""
                                    : currentValue;
                                setSelectedCompanyId(value);
                                setOpenPopover(false);
                              }}
                            >
                              {company?.name} - ({companyId})
                              <Check
                                className={cn(
                                  "ml-auto h-4 w-4",
                                  selectedCompanyId === companyId
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          );
                        })}
                        {hasMoreResults && (
                          <CommandItem disabled>
                            Showing first {MAX_COMPANY_DISPLAY} of{" "}
                            {filteredCompanies.length} results. Refine your
                            search.
                          </CommandItem>
                        )}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              <div className="flex items-center gap-3 mt-2">
                <Checkbox
                  id="defaultCompany"
                  checked={isDefaultCompany}
                  onCheckedChange={(v) => setIsDefaultCompany(v as boolean)}
                />
                <Label htmlFor="defaultCompany">
                  Set this company as default
                </Label>
              </div>
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                disabled={!selectedCompanyId || isUpdatingCompany}
                onClick={handleChangeCompany}
              >
                {isUpdatingCompany ? "Updating..." : "Confirm"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};
