import type { IOperationResult } from "@/platform/managed-apps";
import type { ListKey } from "./lists";
import { listDef, listStore } from "./store";
import type {
  AdminsRead,
  EinstellungenRead,
  FragenkatalogRead,
  FragenpruefungRead,
  IGetAllOptions,
  RanglisteRead,
  RundenRead,
  SpielerdatenRead,
  SpielerregistryRead,
} from "./models";

const PAGE = 500;

function service<R extends { ID?: number }>(key: ListKey) {
  const def = () => listDef(key);
  return {
    async getAll(options?: IGetAllOptions): Promise<IOperationResult<R[]>> {
      try {
        const page = await listStore().getPage(def(), { filter: options?.filter, top: options?.maxPageSize ?? PAGE, next: options?.skipToken });
        return { success: true, data: page.rows as unknown as R[], skipToken: page.next };
      } catch (error) {
        return { success: false, error };
      }
    },
    async get(id: string): Promise<IOperationResult<R>> {
      try {
        return { success: true, data: (await listStore().get(def(), id)) as unknown as R };
      } catch (error) {
        return { success: false, error };
      }
    },
    async create(record: Partial<Omit<R, "ID">> | Record<string, unknown>): Promise<IOperationResult<R>> {
      try {
        return { success: true, data: (await listStore().create(def(), record as Record<string, unknown>)) as unknown as R };
      } catch (error) {
        return { success: false, error };
      }
    },
    async update(id: string, changed: Partial<Omit<R, "ID">> | Record<string, unknown>): Promise<IOperationResult<R>> {
      try {
        return { success: true, data: (await listStore().update(def(), id, changed as Record<string, unknown>)) as unknown as R };
      } catch (error) {
        return { success: false, error };
      }
    },
    /** Wirft bei einem Fehler (wie die ursprüngliche Schnittstelle). */
    async delete(id: string): Promise<void> {
      await listStore().remove(def(), id);
    },
  };
}

export const SpielerdatenService = service<SpielerdatenRead>("spielerdaten");
export const RundenService = service<RundenRead>("runden");
export const FragenpruefungService = service<FragenpruefungRead>("fragenpruefung");
export const FragenkatalogService = service<FragenkatalogRead>("fragenkatalog");
export const AdminsService = service<AdminsRead>("admins");
export const SpielerregistryService = service<SpielerregistryRead>("spielerregistry");
export const RanglisteService = service<RanglisteRead>("rangliste");
export const EinstellungenService = service<EinstellungenRead>("einstellungen");
