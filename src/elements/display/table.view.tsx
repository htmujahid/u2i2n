import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { viewOfGroup, viewOfText } from "../part-view.tsx";

const TableView = viewOfGroup(Table);
const TableCaptionView = viewOfText(TableCaption);
const TableHeaderView = viewOfGroup(TableHeader);
const TableBodyView = viewOfGroup(TableBody);
const TableFooterView = viewOfGroup(TableFooter);
const TableRowView = viewOfGroup(TableRow);
const TableHeadView = viewOfText(TableHead);
const TableCellView = viewOfText(TableCell);

export {
  TableBodyView,
  TableCaptionView,
  TableCellView,
  TableFooterView,
  TableHeaderView,
  TableHeadView,
  TableRowView,
  TableView,
};
